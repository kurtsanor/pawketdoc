import { useState } from "react";

import { PHILIPPINE_LOCATION_OPTIONS } from "../constants/philippine-locations";
import { Link } from "react-router-dom";

const ROLE_OPTIONS = [
  { value: "pet-owner", label: "Pet Owner" },
  { value: "lgu", label: "Local Government Unit (LGU)" },
  { value: "veterinarian", label: "Veterinarian" },
] as const;

/**
 * Renders the register page.
 */
export const RegisterPage = () => {
  const [role, setRole] = useState<(typeof ROLE_OPTIONS)[number]["value"] | "">(
    "",
  );
  const [locationQuery, setLocationQuery] = useState("");
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);

  const filteredLocations = PHILIPPINE_LOCATION_OPTIONS.filter(
    (cityOrMunicipality) =>
      cityOrMunicipality.toLowerCase().includes(locationQuery.toLowerCase()),
  );
  const [location, setLocation] = useState("");

  return (
    <div className="flex flex-col justify-center">
      <h1 className="text-2xl font-semibold mb-2">Create an account</h1>
      <h2 className="text-zinc-500 mb-5">
        Already have an account?{" "}
        <Link className="text-black font-semibold" to="/login">
          Sign in
        </Link>
      </h2>

      {/* Role Selection */}
      <div className="mb-4">
        <label className="block font-medium mb-1">Join as a...</label>
        <select
          className="w-full border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover"
          value={role}
          onChange={(e) =>
            setRole(e.target.value as (typeof ROLE_OPTIONS)[number]["value"])
          }
        >
          <option value="">Select a role</option>
          {ROLE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Location Selection */}
      <div
        className="relative mb-4"
        onBlur={(event) => {
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setIsLocationDropdownOpen(false);
          }
        }}
      >
        <label className="block font-medium mb-1">City / Municipality</label>
        <div className="relative">
          <input
            type="text"
            className="w-full border border-neutral-200 rounded-md py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-accent-hover"
            placeholder="Search city or municipality"
            value={isLocationDropdownOpen ? locationQuery : location}
            onFocus={() => {
              setIsLocationDropdownOpen(true);
              setLocationQuery(location);
            }}
            onChange={(event) => {
              setLocationQuery(event.target.value);
              setLocation("");
              setIsLocationDropdownOpen(true);
            }}
          />
          <button
            type="button"
            className="absolute inset-y-0 right-0 flex items-center px-3 text-zinc-500 transition hover:text-zinc-700"
            onClick={() => {
              setIsLocationDropdownOpen((open) => !open);
              setLocationQuery(location);
            }}
            aria-label="Toggle city and municipality dropdown"
          >
            ▾
          </button>
        </div>

        {isLocationDropdownOpen && (
          <div className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-md border border-neutral-200 bg-white shadow-lg">
            {filteredLocations.length > 0 ? (
              filteredLocations.map((cityOrMunicipality) => (
                <button
                  key={cityOrMunicipality}
                  type="button"
                  className="block w-full px-4 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-100"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    setLocation(cityOrMunicipality);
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

      {/* Common Fields */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-medium mb-1">First Name</label>
          <input
            type="text"
            className="border w-full border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
            placeholder="John"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Last Name</label>
          <input
            type="text"
            className="border w-full border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
            placeholder="Doe"
          />
        </div>
      </div>

      <label className="block font-medium mb-1">Email</label>
      <input
        type="email"
        className="border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
        placeholder="you@example.com"
      />

      <label className="block font-medium mb-1">Password</label>
      <input
        type="password"
        className="border border-neutral-200 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
        placeholder="••••••••"
      />

      {/* Veterinarian-Specific Fields */}
      {role === "veterinarian" && (
        <div className="animate-fadeIn">
          <label className="block font-medium mb-1">PRC License Number</label>
          <input
            type="text"
            className="border border-neutral-200 w-full rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
            placeholder="PRC-12345"
          />

          <label className="block font-medium mb-1">Clinic Name</label>
          <input
            type="text"
            className="border border-neutral-200 w-full rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
            placeholder="Animal Care Clinic"
          />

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
            className="border border-neutral-200 w-full rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
          />

          <div className="bg-warm-amber-50 border border-warm-amber rounded-md p-3 mb-4">
            <p className="text-sm text-warm-amber">
              Your account will be reviewed by an administrator before
              activation. An email will be sent to you once your account is
              approved.
            </p>
          </div>
        </div>
      )}

      {/* LGU-Specific Fields */}
      {role === "lgu" && (
        <div className="animate-fadeIn">
          <label className="block font-medium mb-1">
            Proof of Authorization
          </label>
          <p className="text-sm text-zinc-500 mb-2">
            Upload an authorization letter or official government ID confirming
            your role as an LGU veterinary officer. Accepted formats: JPG, PNG,
            PDF (max 5MB).
          </p>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            className="border border-neutral-200 w-full rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
          />

          <div className="bg-warm-amber-50 border border-warm-amber rounded-md p-3 mb-4">
            <p className="text-sm text-warm-amber">
              Your account will be reviewed by an administrator before
              activation. An email will be sent to you once your account is
              approved.
            </p>
          </div>
        </div>
      )}

      <button className="mt-4 w-full rounded-md bg-accent py-2 px-4 text-white hover:bg-accent-hover transition">
        Register
      </button>
    </div>
  );
};
