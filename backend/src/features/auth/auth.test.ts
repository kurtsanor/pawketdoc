import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { createHash } from "node:crypto";
import { Types } from "mongoose";

const {
  mockUserService,
  mockTokenService,
  mockPasswordService,
  mockAuditLogService,
  mockEmailService,
  mockUserModel,
  mockOwnerModel,
  mockWriteAuditLog,
  mockAuditAction,
} = vi.hoisted(() => ({
  mockUserService: {
    create: vi.fn(),
    findByEmail: vi.fn(),
  },
  mockTokenService: {
    generateToken: vi.fn(),
  },
  mockPasswordService: {
    comparePassword: vi.fn(),
    hashPassword: vi.fn(),
  },
  mockAuditLogService: {},
  mockEmailService: {
    send: vi.fn(),
  },
  mockUserModel: {
    findOne: vi.fn(),
    updateOne: vi.fn(),
  },
  mockOwnerModel: {
    findOne: vi.fn(),
    findByIdAndUpdate: vi.fn(),
  },
  mockWriteAuditLog: vi.fn(),
  mockAuditAction: vi.fn((action: string) => action),
}));

vi.mock("tsyringe", () => ({
  inject: () => () => undefined,
  injectable: () => (target: unknown) => target,
}));

vi.mock("../user/user.service.js", () => ({
  UserService: class UserService {},
}));

vi.mock("../../lib/token.service.js", () => ({
  TokenService: class TokenService {},
}));

vi.mock("../../lib/password.service.js", () => ({
  PasswordService: class PasswordService {},
}));

vi.mock("../../lib/email.service.js", () => ({
  EmailService: class EmailService {},
}));

vi.mock("../audit-log/audit-log.service.js", () => ({
  AuditLogService: class AuditLogService {},
}));

vi.mock("../user/user.model.js", () => ({
  UserModel: mockUserModel,
  OwnerModel: mockOwnerModel,
}));

vi.mock("../audit-log/audit-log.helper.js", () => ({
  writeAuditLog: mockWriteAuditLog,
  auditAction: mockAuditAction,
}));

import { AuthService } from "./auth.service.js";

describe("AuthService", () => {
  let service: AuthService;

  const userId = new Types.ObjectId();
  const actor = {
    userId: userId.toString(),
    role: "OWNER",
  };

  const ownerUser = {
    _id: userId,
    email: "owner@example.com",
    password: "hashed-password",
    firstName: "Jane",
    lastName: "Doe",
    role: "OWNER",
    enabled: true,
  };

  beforeEach(() => {
    vi.clearAllMocks();

    service = new AuthService(
      mockUserService as any,
      mockTokenService as any,
      mockPasswordService as any,
      mockAuditLogService as any,
      mockEmailService as any,
    );

    mockUserService.create.mockResolvedValue(ownerUser);
    mockUserService.findByEmail.mockResolvedValue(ownerUser);

    mockTokenService.generateToken.mockReturnValue("mock-access-token");

    mockPasswordService.comparePassword.mockResolvedValue(true);
    mockPasswordService.hashPassword.mockResolvedValue("new-hashed-password");

    mockEmailService.send.mockResolvedValue(undefined);
    mockWriteAuditLog.mockResolvedValue(undefined);

    mockOwnerModel.findByIdAndUpdate.mockResolvedValue({});
    mockUserModel.updateOne.mockResolvedValue({ modifiedCount: 1 });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("register", () => {
    it("should create an owner account and send an email verification email", async () => {
      const payload = {
        email: "owner@example.com",
        password: "Password123!",
        firstName: "Jane",
        lastName: "Doe",
        location: "Test City",
        role: "OWNER",
      } as any;

      const result = await service.register(payload);

      expect(mockUserService.create).toHaveBeenCalledWith(payload);

      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        mockAuditLogService,
        {
          userId: userId.toString(),
          role: "OWNER",
        },
        "CREATE",
        "User",
        userId.toString(),
        { source: "registration" },
      );

      expect(mockOwnerModel.findByIdAndUpdate).toHaveBeenCalledWith(
        userId.toString(),
        expect.objectContaining({
          emailVerificationTokenHash: expect.any(String),
          emailVerificationTokenExpiresAt: expect.any(Date),
          emailVerificationLastSentAt: expect.any(Date),
        }),
      );

      expect(mockEmailService.send).toHaveBeenCalledWith(
        expect.objectContaining({
          to: payload.email,
          subject: "Verify your PawketDoc email address",
          html: expect.stringContaining("Verify My Email"),
          text: expect.stringContaining("Verify My Email"),
        }),
      );

      expect(result).toEqual(ownerUser);
    });

    it("should send a registration-received email to a veterinarian", async () => {
      const payload = {
        email: "vet@example.com",
        password: "Password123!",
        firstName: "Alex",
        lastName: "Smith",
        location: "Test City",
        role: "VETERINARIAN",
        veterinaryLicenseNumber: "PRC1234567890",
      } as any;

      mockUserService.create.mockResolvedValue({
        ...ownerUser,
        role: "VETERINARIAN",
      });

      await service.register(payload);

      expect(mockEmailService.send).toHaveBeenCalledWith(
        expect.objectContaining({
          to: payload.email,
          subject:
            "PawketDoc Registration Received - Account Under Verification",
        }),
      );

      const email = mockEmailService.send.mock.calls[0]![0];

      expect(email.html).toContain("Veterinarian");
      expect(email.html).toContain("7890");
      expect(email.text).toContain("7890");
      expect(email.html).toContain("currently under verification");
    });

    it("should send a registration-received email to an LGU user", async () => {
      const payload = {
        email: "lgu@example.com",
        password: "Password123!",
        firstName: "Alex",
        lastName: "Smith",
        location: "Bacolod City",
        role: "LGU",
      } as any;

      mockUserService.create.mockResolvedValue({
        ...ownerUser,
        role: "LGU",
      });

      await service.register(payload);

      expect(mockEmailService.send).toHaveBeenCalledWith(
        expect.objectContaining({
          to: payload.email,
          subject:
            "PawketDoc Registration Received - Account Under Verification",
        }),
      );

      expect(mockEmailService.send.mock.calls[0]![0].html).toContain(
        "currently under verification",
      );
    });

    it("should continue registration if veterinarian registration email fails", async () => {
      const payload = {
        email: "vet@example.com",
        firstName: "Alex",
        lastName: "Smith",
        location: "Bacolod City",
        role: "VETERINARIAN",
        veterinaryLicenseNumber: "PRC1234567890",
      } as any;

      mockUserService.create.mockResolvedValue({
        ...ownerUser,
        role: "VETERINARIAN",
      });

      mockEmailService.send.mockRejectedValueOnce(
        new Error("Email service unavailable"),
      );

      const consoleError = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});

      const result = await service.register(payload);

      expect(result).toEqual({
        ...ownerUser,
        role: "VETERINARIAN",
      });

      expect(consoleError).toHaveBeenCalledWith(
        "Failed to send registration email:",
        expect.any(Error),
      );
    });

    it("should propagate errors when user creation fails", async () => {
      mockUserService.create.mockRejectedValue(
        new Error("User creation failed"),
      );

      await expect(
        service.register({
          email: "owner@example.com",
          role: "OWNER",
        } as any),
      ).rejects.toThrow("User creation failed");
    });

    it("should propagate audit logging errors during registration", async () => {
      mockWriteAuditLog.mockRejectedValueOnce(new Error("Audit log failed"));

      await expect(
        service.register({
          email: "owner@example.com",
          role: "OWNER",
        } as any),
      ).rejects.toThrow("Audit log failed");

      expect(mockOwnerModel.findByIdAndUpdate).not.toHaveBeenCalled();
    });
  });

  describe("login", () => {
    it("should log in an enabled owner and return an access token", async () => {
      const result = await service.login({
        email: "owner@example.com",
        password: "Password123!",
      } as any);

      expect(mockUserService.findByEmail).toHaveBeenCalledWith(
        "owner@example.com",
      );

      expect(mockPasswordService.comparePassword).toHaveBeenCalledWith(
        "Password123!",
        "hashed-password",
      );

      expect(mockTokenService.generateToken).toHaveBeenCalledWith({
        _id: userId.toString(),
        role: "OWNER",
      });

      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        mockAuditLogService,
        actor,
        "LOGIN",
        "User",
        userId.toString(),
      );

      expect(result).toEqual({
        accessToken: "mock-access-token",
      });
    });

    it("should reject login when the user does not exist", async () => {
      mockUserService.findByEmail.mockResolvedValue(null);

      await expect(
        service.login({
          email: "missing@example.com",
          password: "Password123!",
        } as any),
      ).rejects.toThrow("Invalid email or password");

      expect(mockPasswordService.comparePassword).not.toHaveBeenCalled();
    });

    it("should reject login when the user has no password", async () => {
      mockUserService.findByEmail.mockResolvedValue({
        ...ownerUser,
        password: undefined,
      });

      await expect(
        service.login({
          email: "owner@example.com",
          password: "Password123!",
        } as any),
      ).rejects.toThrow(
        "Please complete your account setup before logging in.",
      );
    });

    it("should reject login when the user has a setup token", async () => {
      mockUserService.findByEmail.mockResolvedValue({
        ...ownerUser,
        setupTokenHash: "setup-token-hash",
      });

      await expect(
        service.login({
          email: "owner@example.com",
          password: "Password123!",
        } as any),
      ).rejects.toThrow(
        "Please complete your account setup before logging in.",
      );

      expect(mockPasswordService.comparePassword).not.toHaveBeenCalled();
    });

    it("should reject login when the password is incorrect", async () => {
      mockPasswordService.comparePassword.mockResolvedValue(false);

      await expect(
        service.login({
          email: "owner@example.com",
          password: "WrongPassword!",
        } as any),
      ).rejects.toThrow("Invalid email or password");

      expect(mockTokenService.generateToken).not.toHaveBeenCalled();
    });

    it("should reject an unverified veterinarian account", async () => {
      mockUserService.findByEmail.mockResolvedValue({
        ...ownerUser,
        role: "VETERINARIAN",
        isVerified: false,
      });

      await expect(
        service.login({
          email: "vet@example.com",
          password: "Password123!",
        } as any),
      ).rejects.toThrow(
        "Your account is currently under verification. You will receive an email once your account has been approved.",
      );
    });

    it("should reject an unverified LGU account", async () => {
      mockUserService.findByEmail.mockResolvedValue({
        ...ownerUser,
        role: "LGU",
        isVerified: false,
      });

      await expect(
        service.login({
          email: "lgu@example.com",
          password: "Password123!",
        } as any),
      ).rejects.toThrow(
        "Your account is currently under verification. You will receive an email once your account has been approved.",
      );
    });

    it("should reject a disabled owner account", async () => {
      mockUserService.findByEmail.mockResolvedValue({
        ...ownerUser,
        enabled: false,
        emailVerificationTokenHash: "verification-token-hash",
      });

      await expect(
        service.login({
          email: "owner@example.com",
          password: "Password123!",
        } as any),
      ).rejects.toThrow("Please verify your email address before logging in.");
    });

    it("should reject a disabled non-owner account", async () => {
      mockUserService.findByEmail.mockResolvedValue({
        ...ownerUser,
        role: "VETERINARIAN",
        isVerified: true,
        enabled: false,
      });

      await expect(
        service.login({
          email: "vet@example.com",
          password: "Password123!",
        } as any),
      ).rejects.toThrow("User account is disabled.");
    });

    it("should propagate audit logging errors during login", async () => {
      mockWriteAuditLog.mockRejectedValueOnce(new Error("Audit log failed"));

      await expect(
        service.login({
          email: "owner@example.com",
          password: "Password123!",
        } as any),
      ).rejects.toThrow("Audit log failed");
    });
  });

  describe("setupAccount", () => {
    const rawSetupToken = "valid-setup-token";
    const setupTokenHash = createHash("sha256")
      .update(rawSetupToken)
      .digest("hex");

    function mockSetupUserQuery(user: any) {
      const query = {
        select: vi.fn().mockResolvedValue(user),
      };

      mockUserModel.findOne.mockReturnValue(query);

      return query;
    }

    it("should hash the new password and clear the setup token", async () => {
      const user = { _id: userId };

      mockSetupUserQuery(user);

      await service.setupAccount(rawSetupToken, "NewPassword123!", true);

      expect(mockUserModel.findOne).toHaveBeenCalledWith({
        setupTokenHash,
        setupTokenExpiresAt: {
          $gt: expect.any(Date),
        },
      });

      expect(mockPasswordService.hashPassword).toHaveBeenCalledWith(
        "NewPassword123!",
      );

      expect(mockUserModel.updateOne).toHaveBeenCalledWith(
        {
          _id: userId,
          setupTokenHash,
          setupTokenExpiresAt: {
            $gt: expect.any(Date),
          },
        },
        {
          $set: {
            password: "new-hashed-password",
            consentAcceptedAt: expect.any(Date),
            consentVersion: "2026-10",
          },
          $unset: {
            setupTokenHash: 1,
            setupTokenExpiresAt: 1,
          },
        },
      );
    });

    it("should reject an invalid or expired setup token", async () => {
      mockSetupUserQuery(null);

      await expect(
        service.setupAccount(rawSetupToken, "NewPassword123!", true),
      ).rejects.toThrow("This account setup link is invalid or has expired.");

      expect(mockPasswordService.hashPassword).not.toHaveBeenCalled();
    });

    it("should reject when the setup token is no longer valid during update", async () => {
      mockSetupUserQuery({ _id: userId });

      mockUserModel.updateOne.mockResolvedValueOnce({
        modifiedCount: 0,
      });

      await expect(
        service.setupAccount(rawSetupToken, "NewPassword123!", true),
      ).rejects.toThrow("This account setup link is invalid or has expired.");
    });

    it("should propagate password hashing errors", async () => {
      mockSetupUserQuery({ _id: userId });

      mockPasswordService.hashPassword.mockRejectedValueOnce(
        new Error("Hashing failed"),
      );

      await expect(
        service.setupAccount(rawSetupToken, "NewPassword123!", true),
      ).rejects.toThrow("Hashing failed");

      expect(mockUserModel.updateOne).not.toHaveBeenCalled();
    });

    it("should reject when consent is not accepted", async () => {
      await expect(
        service.setupAccount(rawSetupToken, "NewPassword123!", false),
      ).rejects.toMatchObject({
        status: 400,
        message: "You must accept the Privacy Policy and Terms to continue.",
      });

      expect(mockUserModel.findOne).not.toHaveBeenCalled();
      expect(mockPasswordService.hashPassword).not.toHaveBeenCalled();
    });
  });

  describe("verifyEmail", () => {
    function mockVerificationQuery(user: any) {
      const query = {
        select: vi.fn().mockResolvedValue(user),
      };

      mockOwnerModel.findOne.mockReturnValue(query);

      return query;
    }

    it("should enable an owner with a valid verification token", async () => {
      const token = "verification-token";
      const tokenHash = createHash("sha256").update(token).digest("hex");

      const user = {
        _id: userId,
        emailVerificationTokenExpiresAt: new Date(Date.now() + 60_000),
        updateOne: vi.fn().mockResolvedValue({ modifiedCount: 1 }),
      };

      mockVerificationQuery(user);

      await service.verifyEmail({ token } as any);

      expect(mockOwnerModel.findOne).toHaveBeenCalledWith({
        emailVerificationTokenHash: tokenHash,
      });

      expect(user.updateOne).toHaveBeenCalledWith({
        $set: {
          enabled: true,
        },
        $unset: {
          emailVerificationTokenHash: 1,
          emailVerificationTokenExpiresAt: 1,
          emailVerificationLastSentAt: 1,
        },
      });
    });

    it("should reject when the verification token is not found", async () => {
      mockVerificationQuery(null);

      await expect(
        service.verifyEmail({ token: "invalid-token" } as any),
      ).rejects.toThrow("This verification link is invalid or has expired.");
    });

    it("should reject when the verification token has no expiration date", async () => {
      mockVerificationQuery({
        _id: userId,
        emailVerificationTokenExpiresAt: undefined,
      });

      await expect(
        service.verifyEmail({ token: "verification-token" } as any),
      ).rejects.toThrow("This verification link is invalid or has expired.");
    });

    it("should reject when the verification token has expired", async () => {
      mockVerificationQuery({
        _id: userId,
        emailVerificationTokenExpiresAt: new Date(Date.now() - 1_000),
      });

      await expect(
        service.verifyEmail({ token: "expired-token" } as any),
      ).rejects.toThrow("This verification link is invalid or has expired.");
    });
  });

  describe("resendVerification", () => {
    function mockResendQuery(user: any) {
      const query = {
        select: vi.fn().mockResolvedValue(user),
      };

      mockOwnerModel.findOne.mockReturnValue(query);

      return query;
    }

    it("should return without sending email when the owner is not found", async () => {
      mockResendQuery(null);

      await expect(
        service.resendVerification({
          email: "missing@example.com",
        } as any),
      ).resolves.toBeUndefined();

      expect(mockEmailService.send).not.toHaveBeenCalled();
    });

    it("should return without sending email when the owner is already enabled", async () => {
      mockResendQuery({
        _id: userId,
        email: "owner@example.com",
        enabled: true,
      });

      await service.resendVerification({
        email: "owner@example.com",
      } as any);

      expect(mockEmailService.send).not.toHaveBeenCalled();
      expect(mockOwnerModel.findByIdAndUpdate).not.toHaveBeenCalled();
    });

    it("should reject when the resend cooldown has not elapsed", async () => {
      mockResendQuery({
        _id: userId,
        email: "owner@example.com",
        enabled: false,
        emailVerificationLastSentAt: new Date(),
      });

      await expect(
        service.resendVerification({
          email: "owner@example.com",
        } as any),
      ).rejects.toThrow(
        "Please wait before requesting another verification email.",
      );

      expect(mockEmailService.send).not.toHaveBeenCalled();
    });

    it("should resend verification email after the cooldown", async () => {
      mockResendQuery({
        _id: userId,
        email: "owner@example.com",
        enabled: false,
        emailVerificationLastSentAt: new Date(Date.now() - 120_000),
      });

      await service.resendVerification({
        email: "owner@example.com",
      } as any);

      expect(mockOwnerModel.findByIdAndUpdate).toHaveBeenCalledWith(
        userId.toString(),
        expect.objectContaining({
          emailVerificationTokenHash: expect.any(String),
          emailVerificationTokenExpiresAt: expect.any(Date),
          emailVerificationLastSentAt: expect.any(Date),
        }),
      );

      expect(mockEmailService.send).toHaveBeenCalledWith(
        expect.objectContaining({
          to: "owner@example.com",
          subject: "Verify your PawketDoc email address",
        }),
      );
    });
  });

  describe("logout", () => {
    it("should write a logout audit log", async () => {
      await service.logout(actor as any);

      expect(mockWriteAuditLog).toHaveBeenCalledWith(
        mockAuditLogService,
        actor,
        "LOGOUT",
        "User",
        actor.userId,
      );
    });

    it("should propagate audit logging errors", async () => {
      mockWriteAuditLog.mockRejectedValueOnce(new Error("Audit log failed"));

      await expect(service.logout(actor as any)).rejects.toThrow(
        "Audit log failed",
      );
    });
  });
});
