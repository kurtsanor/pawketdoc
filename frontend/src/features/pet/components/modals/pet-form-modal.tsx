import { useState, useRef, useEffect } from "react";
import { useRevalidator } from "react-router-dom";
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconArrowLeft,
  IconGenderMale,
  IconGenderFemale,
  IconCircleCheck,
  IconCircleCheckFilled,
  IconCircleX,
  IconCircleXFilled,
  IconCamera,
  IconPencil,
  IconX,
} from "@tabler/icons-react";
import {
  createPetSchema,
  type CreatePetRequest,
} from "../../schemas/pet.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useCreatePet } from "../../hooks/useCreatePet";
import { Button } from "@/shared/components/button";
import type { Pet } from "../../types/pet.types";
import { useUpdatePet } from "../../hooks/useUpdatePet";

interface PetFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  pet?: Pet;
}

type Species = "Dog" | "Cat" | "";
type Gender = "Male" | "Female";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const getDaysInMonth = (year: number, month: number) =>
  new Date(year, month + 1, 0).getDate();

const getFirstDayOfMonth = (year: number, month: number) =>
  new Date(year, month, 1).getDay();

const formatDisplayDate = (date: Date) =>
  date.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export const PetFormModal = ({ isOpen, onClose, pet }: PetFormModalProps) => {
  const { mutateAsync: createPet, isPending } = useCreatePet();
  const { mutateAsync: updatePet, isPending: isUpdating } = useUpdatePet();
  const { revalidate } = useRevalidator();

  const {
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreatePetRequest>({
    resolver: zodResolver(createPetSchema),
    defaultValues: {
      name: pet?.name || "",
      gender: pet?.gender || undefined,
      species: pet?.species || "",
      breed: pet?.breed || "",
      birthdate: pet?.birthdate ? new Date(pet.birthdate) : new Date(),
      biography: pet?.biography || "",
      isNeutered: pet?.isNeutered || false,
    },
  });

  const species = watch("species");
  const gender = watch("gender");
  const isNeutered = watch("isNeutered");
  const birthdate = watch("birthdate");

  const [photo, setPhoto] = useState<string | null>(pet?.photoUrl || null);
  const [showCalendar, setShowCalendar] = useState(false);

  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());

  const fileInputRef = useRef<HTMLInputElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setShowCalendar(false);
      return;
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowCalendar(false);
      }
    };

    if (showCalendar) {
      document.addEventListener("mousedown", handleClickOutside);

      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, showCalendar]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const url = URL.createObjectURL(file);
      setPhoto(url);
    }
  };

  const executeCreate = async (data: CreatePetRequest) => {
    const isEditMode = !!pet;

    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("gender", data.gender);
    formData.append("species", data.species);
    formData.append("breed", data.breed);
    formData.append("birthdate", data.birthdate.toISOString());
    formData.append("isNeutered", String(data.isNeutered));

    if (data.biography) {
      formData.append("biography", data.biography);
    }

    if (fileInputRef.current?.files?.[0]) {
      formData.append("photo", fileInputRef.current.files[0]);
    }
    try {
      if (isEditMode) {
        await updatePet({ petId: pet._id, data: formData });
        await revalidate();
      } else {
        await createPet(formData);
      }
    } catch (error) {
      console.error("Error creating/updating pet:", error);
    } finally {
      onClose();
    }
  };

  const handleSelectDate = (day: number) => {
    const newDate = new Date(calendarYear, calendarMonth, day);

    setValue("birthdate", newDate, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    setShowCalendar(false);
  };

  const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
  const firstDay = getFirstDayOfMonth(calendarYear, calendarMonth);

  const renderCalendarDays = () => {
    const blanks = Array.from({ length: firstDay }, (_, i) => (
      <div key={`blank-${i}`} className="h-9 w-9" />
    ));

    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const today = new Date();

      const isToday =
        day === today.getDate() &&
        calendarMonth === today.getMonth() &&
        calendarYear === today.getFullYear();

      const isSelected =
        birthdate &&
        birthdate instanceof Date &&
        birthdate.getDate() === day &&
        birthdate.getMonth() === calendarMonth &&
        birthdate.getFullYear() === calendarYear;

      return (
        <button
          key={day}
          type="button"
          onClick={() => handleSelectDate(day)}
          className={`relative h-9 w-9 rounded-md text-xs font-medium transition-colors ${
            isSelected
              ? "bg-accent text-white"
              : isToday
                ? "bg-accent/10 text-accent ring-1 ring-inset ring-accent/20"
                : "text-zinc-700 hover:bg-zinc-100"
          }`}
        >
          {day}
        </button>
      );
    });

    return [...blanks, ...days];
  };

  const goPrevMonth = () => {
    if (calendarMonth === 0) {
      setCalendarMonth(11);
      setCalendarYear((y) => y - 1);
    } else {
      setCalendarMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (calendarMonth === 11) {
      setCalendarMonth(0);
      setCalendarYear((y) => y + 1);
    } else {
      setCalendarMonth((m) => m + 1);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black/50 p-4">
      {/* Modal Container */}
      <div
        className="relative z-10 overflow-x-hidden flex w-full max-w-xl max-h-[90vh] flex-col gap-5 overflow-auto rounded-md bg-white p-4 shadow-2xl animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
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
            {pet ? "Edit Pet" : "Add New Pet"}
          </h3>

          <p className="mt-1 max-w-sm text-sm text-zinc-500 sm:text-base">
            Enter your pet&apos;s details below to create their new record.
          </p>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit(executeCreate)} className="flex flex-col">
          {/* Photo Upload Section */}
          <div className="mb-6 flex flex-col items-center justify-center">
            <div className="relative group">
              {/* Avatar Container */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="relative flex h-28 w-28 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-neutral-300 bg-zinc-50 transition-all duration-200 hover:ring-1 hover:ring-zinc-100 hover:border-zinc-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              >
                {photo ? (
                  <>
                    <img
                      src={photo}
                      alt="Pet avatar"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Dark hover overlay with camera icon */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <IconCamera size={22} className="text-white" />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-1.5 text-zinc-400 transition-colors group-hover:text-zinc-600">
                    <IconCamera size={24} />
                    <span className="text-[11px] font-medium">Upload</span>
                  </div>
                )}
              </button>

              {/* Quick Action Badges */}
              {photo ? (
                /* Remove Photo Badge */
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhoto(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="absolute -right-1 bottom-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-zinc-600 shadow-md ring-1 ring-black/5 transition-transform hover:scale-110 hover:bg-red-50 hover:text-red-600 active:scale-95"
                  title="Remove photo"
                >
                  <IconX size={16} />
                </button>
              ) : (
                /* Edit Badge when empty */
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="pointer-events-none absolute -right-1 bottom-1 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white shadow-md transition-transform group-hover:scale-105"
                >
                  <IconPencil size={18} />
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoChange}
            />

            <p className="mt-2 text-xs font-medium text-zinc-500">
              {photo
                ? "Click avatar to change photo"
                : "Upload photo (optional)"}
            </p>
          </div>
          {/* Name */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Pet Name <span className="text-red-400">*</span>
            </label>

            <input
              type="text"
              placeholder="e.g. Mikado"
              className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              {...register("name")}
              disabled={isSubmitting || isPending || isUpdating}
            />

            {errors.name && (
              <p className="text-red-error text-sm mt-1">
                {errors.name.message}
              </p>
            )}
          </div>
          {/* Species */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Species <span className="text-red-400">*</span>
            </label>

            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "Dog", icon: "/dog_illustration.png" },
                { name: "Cat", icon: "/cat_illustration.png" },
              ].map(({ name, icon }) => {
                const isSelected = species === name;

                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() =>
                      setValue("species", name as Species, {
                        shouldValidate: true,
                        shouldDirty: true,
                        shouldTouch: true,
                      })
                    }
                    disabled={isSubmitting || isPending || isUpdating}
                    className={`group relative flex h-10 items-center justify-between overflow-visible rounded-md border px-4 py-2 text-base transition-all focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 ${
                      isSelected
                        ? "bg-accent *:text-white border-none font-semibold"
                        : "border-neutral-300 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50"
                    }`}
                  >
                    <span>{name}</span>

                    <div className="pointer-events-none relative h-full w-0">
                      <img
                        src={icon}
                        alt={name}
                        className={`absolute top-1/2 -right-9 h-40 w-40 max-w-none -translate-y-1/2 object-contain transition-all duration-200 ${
                          isSelected
                            ? "scale-100 opacity-100"
                            : "scale-90 opacity-60 grayscale group-hover:opacity-80"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {errors.species && (
              <p className="mt-1 text-sm text-red-error">
                {errors.species.message}
              </p>
            )}
          </div>
          {/* Breed */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Breed <span className="text-red-400">*</span>
            </label>

            <input
              type="text"
              placeholder="e.g. British Shorthair"
              className="w-full rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              {...register("breed")}
              disabled={isSubmitting || isPending || isUpdating}
            />

            {errors.breed && (
              <p className="text-red-error text-sm mt-1">
                {errors.breed.message}
              </p>
            )}
          </div>
          {/* Date of Birth */}
          <div className="relative mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Date of Birth <span className="text-red-400">*</span>
            </label>

            <button
              type="button"
              ref={inputRef}
              onClick={() => setShowCalendar((prev) => !prev)}
              disabled={isSubmitting || isPending || isUpdating}
              className="flex w-full items-center justify-between rounded-md border border-neutral-300 bg-white px-4 py-2 text-left hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className={birthdate ? "text-zinc-900" : "text-zinc-400"}>
                {birthdate ? formatDisplayDate(birthdate) : "Select date"}
              </span>

              <IconChevronDown size={16} className="text-zinc-400" />
            </button>

            {showCalendar && (
              <div
                ref={calendarRef}
                className="absolute z-20 mt-2 w-72 overflow-hidden rounded-md border border-neutral-300 bg-white p-3 shadow-lg"
              >
                <div className="mb-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={goPrevMonth}
                    className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-700"
                  >
                    <IconChevronLeft size={18} />
                  </button>

                  <div className="text-sm font-semibold text-zinc-800">
                    {MONTHS[calendarMonth]} {calendarYear}
                  </div>

                  <button
                    type="button"
                    onClick={goNextMonth}
                    className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-700"
                  >
                    <IconChevronRight size={18} />
                  </button>
                </div>

                <div className="mb-1 grid grid-cols-7 gap-1">
                  {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                    <div
                      key={d}
                      className="flex h-9 w-9 items-center justify-center text-xs font-medium text-zinc-400"
                    >
                      {d}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {renderCalendarDays()}
                </div>
              </div>
            )}

            {errors.birthdate && (
              <p className="text-red-error text-sm mt-1">
                {errors.birthdate.message}
              </p>
            )}
          </div>
          {/* Gender */}
          {/* Gender */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Sex <span className="text-red-400">*</span>
            </label>

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  type: "Male" as Gender,
                  Icon: IconGenderMale,
                  activeClass: "border-[#228BE6] text-[#228BE6] font-semibold",
                  activeIconClass: "text-blue-500",
                },
                {
                  type: "Female" as Gender,
                  Icon: IconGenderFemale,
                  activeClass:
                    "bg-pink-40/80 border-pink-300 text-pink-700 font-semibold",
                  activeIconClass: "text-pink-500",
                },
              ].map(({ type, Icon, activeClass, activeIconClass }) => {
                const isSelected = gender === type;

                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() =>
                      setValue("gender", type, {
                        shouldValidate: true,
                        shouldDirty: true,
                        shouldTouch: true,
                      })
                    }
                    disabled={isSubmitting || isPending}
                    className={`flex h-10 items-center justify-between rounded-md border px-4 py-2 transition-all focus:outline-none ${
                      isSelected
                        ? activeClass
                        : "border-neutral-300 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50"
                    }`}
                  >
                    <span>{type}</span>
                    <Icon
                      size={20}
                      className={`transition-colors ${
                        isSelected ? activeIconClass : "text-zinc-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {errors.gender && (
              <p className="text-red-error text-sm mt-1">
                {errors.gender.message}
              </p>
            )}
          </div>
          {/* Neutered / Spayed */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Neutered / Spayed
            </label>

            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  value: true,
                  label: "Yes",
                  IconOutline: IconCircleCheck,
                  IconFilled: IconCircleCheckFilled,
                },
                {
                  value: false,
                  label: "No",
                  IconOutline: IconCircleX,
                  IconFilled: IconCircleXFilled,
                },
              ].map(({ value, label, IconOutline, IconFilled }) => {
                const isSelected = isNeutered === value;

                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() =>
                      setValue("isNeutered", value, {
                        shouldValidate: true,
                        shouldDirty: true,
                        shouldTouch: true,
                      })
                    }
                    disabled={isSubmitting || isPending}
                    className={`flex border-neutral-300 h-10 items-center justify-between rounded-md border bg-white px-4 py-2 transition-all focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3 ${
                      isSelected
                        ? "font-semibold text-zinc-900"
                        : "text-zinc-500 hover:border-zinc-300 hover:bg-zinc-50"
                    }`}
                  >
                    <span>{label}</span>

                    {isSelected ? (
                      <IconFilled size={20} className="text-zinc-900" />
                    ) : (
                      <IconOutline size={20} className="text-zinc-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {errors.isNeutered && (
              <p className="mt-1 text-sm text-red-error">
                {errors.isNeutered.message}
              </p>
            )}
          </div>
          {/* Biography */}
          <div className="mb-4">
            <label className="mb-1 block text-sm font-semibold">
              Biography
            </label>

            <textarea
              rows={3}
              placeholder="A short description about your pet..."
              className="w-full resize-none rounded-md border border-neutral-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-3"
              {...register("biography")}
              disabled={isSubmitting || isPending || isUpdating}
            />

            {errors.biography && (
              <p className="text-red-error text-sm mt-1">
                {errors.biography.message}
              </p>
            )}
          </div>
          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting || isPending || isUpdating}
              className="rounded-md px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <Button
              isLoading={isSubmitting || isPending || isUpdating}
              type="submit"
            >
              {pet ? "Update Pet" : "Add Pet"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
