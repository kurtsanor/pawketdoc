import { useState } from "react";
import { PHILIPPINE_LOCATION_OPTIONS } from "../constants/philippine-locations";
import type { RegisterPayload } from "../schemas/register.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../schemas/register.schema";
import { useRegister } from "../hooks/useRegister";
import { Button } from "@/shared/components/button";
import { Link } from "react-router-dom";
import { PasswordInput } from "@/shared/components/password-input";

const ROLE_OPTIONS = [
  { value: "OWNER", label: "Pet Owner" },
  { value: "LGU", label: "Local Government Unit (LGU)" },
  { value: "VETERINARIAN", label: "Veterinarian" },
] as const;

const StepSection = ({
  number,
  title,
  children,
  isLast = false,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
  isLast?: boolean;
}) => (
  <section className="relative pb-3">
    <span className="absolute -left-10 top-0 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 text-sm font-medium text-zinc-700">
      {number}
    </span>
    {!isLast && (
      <span className="absolute -left-[26px] top-8 bottom-0 w-px bg-zinc-200" />
    )}
    <h2 className="mb-4 font-semibold text-black">{title}</h2>
    {children}
  </section>
);

/**
 * Register form component that allows users to create an account by providing their role, location, and personal information.
 * @returns The register form component.
 */
export const RegisterForm = () => {
  const { mutate: registerUser, isPending } = useRegister();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterPayload>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: "OWNER",
      firstName: "",
      lastName: "",
      location: "",
      email: "",
      password: "",
      confirmPassword: "",
      consent: false,
    },
  });

  /**
   * Executes the registration process by creating a FormData object and submitting it.
   * @param data The registration data.
   */
  const executeRegister = (data: RegisterPayload) => {
    const formData = new FormData();

    formData.append("role", data.role);
    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("location", data.location);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("consent", String(data.consent));

    if (data.role === "VETERINARIAN") {
      formData.append("veterinaryLicenseNumber", data.prcLicense);
      formData.append("clinicName", data.clinicName);
      formData.append("files", data.proofOfRegistration[0]);
    }

    if (data.role === "LGU") {
      formData.append("files", data.proofOfAuthorization[0]);
    }

    registerUser(formData);
  };

  // Watch the dynamically shifting account role
  const selectedRole = watch("role");
  const selectedLocation = watch("location");

  // Dropdown state management only
  const [locationQuery, setLocationQuery] = useState("");
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);

  const filteredLocations = PHILIPPINE_LOCATION_OPTIONS.filter(
    (cityOrMunicipality) =>
      cityOrMunicipality.toLowerCase().includes(locationQuery.toLowerCase()),
  );

  return (
    <form onSubmit={handleSubmit(executeRegister)}>
      <StepSection number={1} title="Choose your role">
        <div className="mb-4">
          <label className="block font-medium mb-1">Account Type</label>

          <select
            className="w-full border border-neutral-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
            value={selectedRole}
            disabled={isSubmitting || isPending}
            onChange={(e) =>
              setValue(
                "role",
                e.target.value as (typeof ROLE_OPTIONS)[number]["value"],
                {
                  shouldValidate: true,
                  shouldDirty: true,
                },
              )
            }
          >
            <option value="">Select account</option>

            {ROLE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          {errors.role && (
            <p className="text-red-error text-sm mt-1">{errors.role.message}</p>
          )}
        </div>
      </StepSection>

      {/* Common Fields */}
      <StepSection number={2} title="Personal information">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block font-medium mb-1">First Name</label>

            <input
              type="text"
              className="border w-full border-neutral-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              placeholder="John"
              {...register("firstName")}
              disabled={isSubmitting || isPending}
            />

            {errors.firstName && (
              <p className="text-red-error text-sm mt-1">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block font-medium mb-1">Last Name</label>

            <input
              type="text"
              className="border w-full border-neutral-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              placeholder="Doe"
              {...register("lastName")}
              disabled={isSubmitting || isPending}
            />

            {errors.lastName && (
              <p className="text-red-error text-sm mt-1">
                {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        {/* Location Selection */}
        <div
          className="relative mb-4"
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget as Node | null)
            ) {
              setIsLocationDropdownOpen(false);

              // If the user typed something without selecting
              // a valid location, clear the selected location.
              const isValidLocation = PHILIPPINE_LOCATION_OPTIONS.includes(
                selectedLocation as (typeof PHILIPPINE_LOCATION_OPTIONS)[number],
              );

              if (!isValidLocation) {
                setValue("location", "", {
                  shouldValidate: true,
                  shouldDirty: true,
                });
                setLocationQuery("");
              }
            }
          }}
        >
          <label className="block font-medium mb-1">City / Municipality</label>

          <div className="relative">
            <input
              type="text"
              className="w-full border border-neutral-300 rounded-md py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              placeholder="Search city or municipality"
              value={isLocationDropdownOpen ? locationQuery : selectedLocation}
              onFocus={() => {
                setIsLocationDropdownOpen(true);
                setLocationQuery(selectedLocation);
              }}
              onChange={(event) => {
                const query = event.target.value;

                setLocationQuery(query);
                setIsLocationDropdownOpen(true);

                // Clear the actual form location while the user is typing.
                // The location is only set again when an option is selected.
                setValue("location", "", {
                  shouldValidate: true,
                  shouldDirty: true,
                });
              }}
            />

            <button
              type="button"
              className="absolute inset-y-0 right-0 flex items-center px-3 text-zinc-500 transition hover:text-zinc-700"
              onClick={() => {
                setIsLocationDropdownOpen((open) => !open);
                setLocationQuery(selectedLocation);
              }}
              aria-label="Toggle city and municipality dropdown"
            >
              ▾
            </button>
          </div>

          {isLocationDropdownOpen && (
            <div className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-md border border-neutral-300 bg-white shadow-lg">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((cityOrMunicipality) => (
                  <button
                    key={cityOrMunicipality}
                    type="button"
                    className="block w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-100"
                    onMouseDown={(event) => event.preventDefault()}
                    disabled={isSubmitting || isPending}
                    onClick={() => {
                      // Only a dropdown selection can set the
                      // actual form location.
                      setValue("location", cityOrMunicipality, {
                        shouldValidate: true,
                        shouldDirty: true,
                      });

                      setLocationQuery(cityOrMunicipality);
                      setIsLocationDropdownOpen(false);
                    }}
                  >
                    {cityOrMunicipality}
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-zinc-500">
                  No matching city or municipality found.
                </div>
              )}
            </div>
          )}

          {errors.location && (
            <p className="text-red-error text-sm mt-1">
              {errors.location.message}
            </p>
          )}
        </div>

        {/* Email */}
      </StepSection>
      <StepSection
        number={3}
        title="Account Setup"
        isLast={selectedRole === "OWNER"}
      >
        <div className="flex flex-col mb-4">
          <label className="block font-medium mb-1">Email</label>

          <input
            type="email"
            className="border border-neutral-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
            placeholder="you@example.com"
            {...register("email")}
            disabled={isSubmitting || isPending}
          />

          {errors.email && (
            <p className="text-red-error text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="flex flex-col mb-4">
          <label className="block font-medium mb-1">Password</label>

          <PasswordInput
            placeholder="••••••••"
            autoComplete="new-password"
            {...register("password", { deps: ["confirmPassword"] })}
            disabled={isSubmitting || isPending}
          />

          {errors.password && (
            <p className="text-red-error text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Re-type Password */}
        <div className="flex flex-col mb-4">
          <label className="block font-medium mb-1">Re-type Password</label>

          <PasswordInput
            placeholder="••••••••"
            autoComplete="new-password"
            {...register("confirmPassword")}
            disabled={isSubmitting || isPending}
          />

          {errors.confirmPassword && (
            <p className="text-red-error text-sm mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      </StepSection>

      {/* Veterinarian-Specific Fields */}
      {selectedRole !== "OWNER" && (
        <StepSection number={4} title="Verification documents" isLast>
          {selectedRole === "VETERINARIAN" && (
            <>
              <div className="flex flex-col mb-4">
                <label className="block font-medium mb-1">
                  PRC License Number
                </label>

                <input
                  type="text"
                  className="border border-neutral-300 w-full rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  placeholder="PRC-12345"
                  {...register("prcLicense")}
                  disabled={isSubmitting || isPending}
                />

                {"prcLicense" in errors && errors.prcLicense && (
                  <p className="text-red-error text-sm mt-1">
                    {errors.prcLicense.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col mb-4">
                <label className="block font-medium mb-1">Clinic Name</label>

                <input
                  type="text"
                  className="border border-neutral-300 w-full rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  placeholder="Animal Care Clinic"
                  {...register("clinicName")}
                  disabled={isSubmitting || isPending}
                />

                {"clinicName" in errors && errors.clinicName && (
                  <p className="text-red-error text-sm mt-1">
                    {errors.clinicName.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col mb-4">
                <label className="block font-medium mb-1">
                  Proof of Registration
                </label>

                <p className="text-sm text-zinc-500 mb-2">
                  Upload a clear photo or scan of your PRC ID or Certificate of
                  Registration. Accepted formats: JPG, PNG, PDF (max 5MB).
                </p>

                <input
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  className="border border-neutral-300 w-full rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                  {...register("proofOfRegistration")}
                  disabled={isSubmitting || isPending}
                />

                {"proofOfRegistration" in errors &&
                  errors.proofOfRegistration && (
                    <p className="text-red-error text-sm mt-1">
                      {errors.proofOfRegistration.message}
                    </p>
                  )}
              </div>
            </>
          )}

          {/* LGU-Specific Fields */}
          {selectedRole === "LGU" && (
            <div className="flex flex-col mb-4">
              <label className="block font-medium mb-1">
                Proof of Authorization
              </label>

              <p className="text-sm text-zinc-500 mb-2">
                Upload an authorization letter or official government ID
                confirming your role as an LGU veterinary officer. Accepted
                formats: JPG, PNG, PDF (max 5MB).
              </p>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf"
                className="border border-neutral-300 w-full rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
                {...register("proofOfAuthorization")}
                disabled={isSubmitting || isPending}
              />

              {"proofOfAuthorization" in errors &&
                errors.proofOfAuthorization && (
                  <p className="text-red-error text-sm mt-1">
                    {errors.proofOfAuthorization.message}
                  </p>
                )}
            </div>
          )}
        </StepSection>
      )}

      <div className="mb-4">
        <label className="flex items-start gap-2 text-sm text-zinc-600">
          <input type="checkbox" className="mt-1" {...register("consent")} />
          <span>
            I have read and agree to the{" "}
            <a href="/privacy" target="_blank" rel="noreferrer" className="underline">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/terms" target="_blank" rel="noreferrer" className="underline">
              Terms
            </a>
            , and consent to PawketDoc processing my personal data as described.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-sm text-red-600">{errors.consent.message}</p>
        )}
      </div>

      <Button isLoading={isPending} className="w-full mt-0">
        Register
      </Button>

      <p className="text-zinc-500 mt-5 text-center text-sm">
        Dont have an account?{" "}
        <Link to="/login" className="text-black underline">
          Sign in
        </Link>
      </p>
    </form>
  );
};
