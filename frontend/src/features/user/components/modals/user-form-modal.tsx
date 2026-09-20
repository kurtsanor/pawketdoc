import { useEffect, useRef } from "react";
import {
  IconArrowLeft,
  IconChevronDown,
  IconUserPlus,
} from "@tabler/icons-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/shared/components/button";
import { PHILIPPINE_LOCATION_OPTIONS } from "../../../auth/constants/philippine-locations";
import { useCreateUser } from "../../hooks/useCreateUser";

type UserRole = "OWNER" | "VETERINARIAN" | "LGU" | "ADMIN";

type UserFormValues = {
  role: UserRole;
  firstName: string;
  lastName: string;
  location: string;
  email: string;
  password: string;
  clinicName?: string;
  veterinaryLicenseNumber?: string;
};

export interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: "OWNER", label: "Pet Owner" },
  { value: "VETERINARIAN", label: "Veterinarian" },
  { value: "LGU", label: "Local Government Unit (LGU)" },
  { value: "ADMIN", label: "Administrator" },
];

const inputClassName =
  "w-full rounded-md border border-neutral-300 bg-white px-4 py-2 text-base font-normal text-zinc-900 placeholder:font-normal placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3";

export const UserFormModal = ({ isOpen, onClose }: UserFormModalProps) => {
  const { mutateAsync: create, isPending } = useCreateUser();
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [locationQuery, setLocationQuery] = useState("");
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const roleMenuRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    resetField,
    formState: { errors, isSubmitting },
  } = useForm<UserFormValues>({
    defaultValues: {
      role: "OWNER",
      firstName: "",
      lastName: "",
      location: "",
      email: "",
      password: "",
    },
  });

  const selectedRole = watch("role");
  const selectedLocation = watch("location");
  const selectedRoleLabel = ROLE_OPTIONS.find(
    (option) => option.value === selectedRole,
  )?.label;
  const filteredLocations = PHILIPPINE_LOCATION_OPTIONS.filter(
    (cityOrMunicipality) =>
      cityOrMunicipality.toLowerCase().includes(locationQuery.toLowerCase()),
  );

  useEffect(() => {
    // if (!isOpen) {
    //   setIsRoleMenuOpen(false);
    //   return;
    // }

    const handleClickOutside = (event: MouseEvent) => {
      if (!roleMenuRef.current?.contains(event.target as Node)) {
        setIsRoleMenuOpen(false);
      }
    };

    if (isRoleMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, isRoleMenuOpen]);

  const changeRole = (role: UserRole) => {
    setValue("role", role, { shouldDirty: true, shouldValidate: true });
    resetField("clinicName");
    resetField("veterinaryLicenseNumber");
    setIsRoleMenuOpen(false);
  };

  const submitForm = async (data: UserFormValues) => {
    if (data.role === "VETERINARIAN") {
      await create({
        role: data.role,
        firstName: data.firstName,
        lastName: data.lastName,
        location: data.location,
        email: data.email,
        password: data.password,
        clinicName: data.clinicName ?? "",
        veterinaryLicenseNumber: data.veterinaryLicenseNumber ?? "",
      });
    } else {
      await create({
        role: data.role,
        firstName: data.firstName,
        lastName: data.lastName,
        location: data.location,
        email: data.email,
        password: data.password,
      });
    }

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/50 p-4">
      <div
        className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col gap-5 overflow-x-hidden overflow-y-auto rounded-md bg-white p-4 shadow-2xl animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex flex-col items-center pt-1 text-center">
          <button
            type="button"
            onClick={onClose}
            className="absolute left-0 top-0 rounded-lg p-1 text-zinc-600 transition-colors hover:text-zinc-900"
            aria-label="Go back"
          >
            <IconArrowLeft size={20} />
          </button>

          <h3 className="text-lg font-semibold text-zinc-900 sm:text-2xl">
            Add User
          </h3>
          <p className="mt-1 max-w-sm text-sm text-zinc-500 sm:text-base">
            Enter the account details below to create a new user.
          </p>
        </div>

        <form onSubmit={handleSubmit(submitForm)} className="flex flex-col">
          <div className="mb-4" ref={roleMenuRef}>
            <label className="mb-1 block text-sm font-semibold">
              Account Type <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsRoleMenuOpen((open) => !open)}
                className={`${inputClassName} flex items-center justify-between text-left`}
                aria-expanded={isRoleMenuOpen}
              >
                <span className="flex items-center gap-2">
                  <IconUserPlus size={16} className="text-zinc-500" />
                  {selectedRoleLabel}
                </span>
                <IconChevronDown size={16} className="text-zinc-400" />
              </button>

              {isRoleMenuOpen && (
                <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-md border border-neutral-300 bg-white p-2 shadow-lg">
                  {ROLE_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => changeRole(option.value)}
                      className={`w-full rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                        selectedRole === option.value
                          ? "bg-accent/10 text-accent"
                          : "text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              First Name <span className="text-red-400">*</span>
              <input
                {...register("firstName", {
                  required: "First name is required",
                })}
                className={`${inputClassName} mt-1`}
                placeholder="John"
              />
              {errors.firstName && (
                <ErrorMessage message={errors.firstName.message} />
              )}
            </label>
            <label className="text-sm font-semibold">
              Last Name <span className="text-red-400">*</span>
              <input
                {...register("lastName", { required: "Last name is required" })}
                className={`${inputClassName} mt-1`}
                placeholder="Doe"
              />
              {errors.lastName && (
                <ErrorMessage message={errors.lastName.message} />
              )}
            </label>
          </div>

          <Field label="City / Municipality" error={errors.location?.message}>
            <div
              className="relative"
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget as Node | null,
                  )
                ) {
                  setIsLocationDropdownOpen(false);

                  if (
                    !PHILIPPINE_LOCATION_OPTIONS.includes(
                      selectedLocation as any,
                    )
                  ) {
                    setValue("location", "", {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                    setLocationQuery("");
                  }
                }
              }}
            >
              <input
                {...register("location", { required: "Location is required" })}
                className={`${inputClassName} pr-10`}
                placeholder="Search city or municipality"
                value={
                  isLocationDropdownOpen ? locationQuery : selectedLocation
                }
                onFocus={() => {
                  setIsLocationDropdownOpen(true);
                  setLocationQuery(selectedLocation);
                }}
                onChange={(event) => {
                  setLocationQuery(event.target.value);
                  setIsLocationDropdownOpen(true);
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
                <IconChevronDown size={16} />
              </button>

              {isLocationDropdownOpen && (
                <div className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-md border border-neutral-300 bg-white shadow-lg">
                  {filteredLocations.length > 0 ? (
                    filteredLocations.map((cityOrMunicipality) => (
                      <button
                        key={cityOrMunicipality}
                        type="button"
                        className="block w-full px-4 py-2 text-left text-base font-normal text-zinc-700 hover:bg-zinc-100"
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => {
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
            </div>
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Invalid email address",
                },
              })}
              className={inputClassName}
              placeholder="you@example.com"
            />
          </Field>
          <Field label="Password" error={errors.password?.message}>
            <input
              type="password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
              className={inputClassName}
              placeholder="Enter a secure password"
            />
          </Field>

          {selectedRole === "VETERINARIAN" && (
            <>
              <Field label="Clinic Name" error={errors.clinicName?.message}>
                <input
                  {...register("clinicName", {
                    required: "Clinic name is required",
                  })}
                  className={inputClassName}
                  placeholder="Animal Care Clinic"
                />
              </Field>
              <Field
                label="Veterinary License Number"
                error={errors.veterinaryLicenseNumber?.message}
              >
                <input
                  {...register("veterinaryLicenseNumber", {
                    required: "Veterinary license number is required",
                  })}
                  className={inputClassName}
                  placeholder="PRC-12345"
                />
              </Field>
            </>
          )}

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              className="bg-zinc-200 font-medium text-zinc-800 hover:bg-zinc-300"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isSubmitting || isPending}
              disabled={isSubmitting || isPending}
              icon={<IconUserPlus size={16} />}
            >
              Create User
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ErrorMessage = ({ message }: { message?: string }) => (
  <span className="mt-1 block text-sm font-normal text-red-error">
    {message}
  </span>
);

const Field = ({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) => (
  <label className="mb-4 text-sm font-semibold">
    {label} <span className="text-red-400">*</span>
    <div className="mt-1">{children}</div>
    {error && <ErrorMessage message={error} />}
  </label>
);
