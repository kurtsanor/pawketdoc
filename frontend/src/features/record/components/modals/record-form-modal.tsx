import { useState, useRef, useEffect } from "react";
import {
  IconX,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconStethoscope,
  IconVaccine,
  IconPill,
  IconNotes,
  IconPaperclip,
} from "@tabler/icons-react";

interface RecordFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type RecordType =
  | "diagnosis"
  | "treatment"
  | "medication"
  | "observation"
  | "note";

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

const recordTypeOptions: {
  value: RecordType;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "diagnosis",
    label: "Diagnosis",
    icon: <IconStethoscope size={16} />,
  },
  { value: "treatment", label: "Treatment", icon: <IconVaccine size={16} /> },
  { value: "medication", label: "Medication", icon: <IconPill size={16} /> },
  { value: "observation", label: "Observation", icon: <IconNotes size={16} /> },
  { value: "note", label: "Note", icon: <IconNotes size={16} /> },
];

export const RecordFormModal = ({ isOpen, onClose }: RecordFormModalProps) => {
  const [recordType, setRecordType] = useState<RecordType>("diagnosis");
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);

  const [dateRecorded, setDateRecorded] = useState<Date | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());

  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);

  // Diagnosis-specific
  const [diagnosisName, setDiagnosisName] = useState("");
  const [severity, setSeverity] = useState("");
  const [notes, setNotes] = useState("");

  // Treatment-specific
  const [treatmentName, setTreatmentName] = useState("");
  const [procedureType, setProcedureType] = useState("");
  const [outcome, setOutcome] = useState("");

  // Medication-specific
  const [medicationName, setMedicationName] = useState("");
  const [dosage, setDosage] = useState("");
  const [frequency, setFrequency] = useState("");
  const [duration, setDuration] = useState("");
  const [instructions, setInstructions] = useState("");

  // Observation-specific
  const [symptoms, setSymptoms] = useState("");
  const [behavior, setBehavior] = useState("");
  const [appetite, setAppetite] = useState("");
  const [energyLevel, setEnergyLevel] = useState("");

  const typeDropdownRef = useRef<HTMLDivElement>(null);
  const typeButtonRef = useRef<HTMLButtonElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const dateInputRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setShowTypeDropdown(false);
      setShowCalendar(false);
      return;
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (
        typeDropdownRef.current &&
        !typeDropdownRef.current.contains(e.target as Node) &&
        typeButtonRef.current &&
        !typeButtonRef.current.contains(e.target as Node)
      ) {
        setShowTypeDropdown(false);
      }
      if (
        calendarRef.current &&
        !calendarRef.current.contains(e.target as Node) &&
        dateInputRef.current &&
        !dateInputRef.current.contains(e.target as Node)
      ) {
        setShowCalendar(false);
      }
    };

    if (showTypeDropdown || showCalendar) {
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [isOpen, showTypeDropdown, showCalendar]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // handle submit
    onClose();
  };

  const handleSelectDate = (day: number) => {
    const newDate = new Date(calendarYear, calendarMonth, day);
    setDateRecorded(newDate);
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
      const isToday =
        day === new Date().getDate() &&
        calendarMonth === new Date().getMonth() &&
        calendarYear === new Date().getFullYear();

      const isSelected =
        dateRecorded &&
        dateRecorded.getDate() === day &&
        dateRecorded.getMonth() === calendarMonth &&
        dateRecorded.getFullYear() === calendarYear;

      return (
        <button
          key={day}
          type="button"
          onClick={() => handleSelectDate(day)}
          className={`relative h-9 w-9 rounded-md text-xs font-medium transition-colors
            ${
              isSelected
                ? "bg-accent text-white"
                : isToday
                  ? "bg-accent/10 text-accent ring-1 ring-inset ring-accent/20"
                  : "text-zinc-700 hover:bg-zinc-100"
            }
          `}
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setAttachment(file);
  };

  const selectedTypeOption = recordTypeOptions.find(
    (opt) => opt.value === recordType,
  )!;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-xl rounded-md bg-white shadow-xl max-h-[90vh] overflow-auto animate-[modalSlideDown_0.2s_cubic-bezier(0.16,1,0.3,1)]">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">Add Health Record</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
          >
            <IconX size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 px-6 py-5">
          {/* Record Type Dropdown */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Record Type <span className="text-red-400">*</span>
            </label>

            <div className="relative">
              <button
                type="button"
                ref={typeButtonRef}
                onClick={() => setShowTypeDropdown((s) => !s)}
                className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-left outline-none transition hover:bg-zinc-50 focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <span className="flex items-center gap-2 text-zinc-900">
                  {selectedTypeOption.icon}
                  {selectedTypeOption.label}
                </span>
                <IconChevronDown size={16} className="text-zinc-400" />
              </button>

              {showTypeDropdown && (
                <div
                  ref={typeDropdownRef}
                  className="absolute z-20 mt-2 w-full overflow-hidden rounded-md border border-neutral-200 bg-white p-2 shadow-lg"
                >
                  {recordTypeOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setRecordType(opt.value);
                        setShowTypeDropdown(false);
                      }}
                      className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors ${
                        recordType === opt.value
                          ? "bg-accent/10 text-accent"
                          : "text-zinc-700 hover:bg-zinc-50"
                      }`}
                    >
                      {opt.icon}
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Date Recorded */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Date Recorded <span className="text-red-400">*</span>
            </label>

            <div className="relative">
              <button
                type="button"
                ref={dateInputRef}
                onClick={() => setShowCalendar((s) => !s)}
                className="flex w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-left outline-none transition hover:bg-zinc-50 focus:border-accent focus:ring-1 focus:ring-accent"
              >
                <span
                  className={dateRecorded ? "text-zinc-900" : "text-zinc-400"}
                >
                  {dateRecorded
                    ? formatDisplayDate(dateRecorded)
                    : "Select date"}
                </span>
                <IconChevronDown size={16} className="text-zinc-400" />
              </button>

              {showCalendar && (
                <div
                  ref={calendarRef}
                  className="absolute z-20 mt-2 w-72 overflow-hidden rounded-md border border-neutral-200 bg-white p-3 shadow-lg"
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
            </div>
          </div>

          {/* Category (optional) */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Category (optional)
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g. Illness, Checkup, Surgery"
              className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          {/* Diagnosis Fields */}
          {recordType === "diagnosis" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-bold">
                  Diagnosis Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={diagnosisName}
                  onChange={(e) => setDiagnosisName(e.target.value)}
                  placeholder="e.g. Upper Respiratory Infection"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold">Severity</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                >
                  <option value="">Select severity</option>
                  <option value="Mild">Mild</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Severe">Severe</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold">
                  Clinical Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional clinical observations..."
                  className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
            </>
          )}

          {/* Treatment Fields */}
          {recordType === "treatment" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-bold">
                  Treatment Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={treatmentName}
                  onChange={(e) => setTreatmentName(e.target.value)}
                  placeholder="e.g. Dental Cleaning, Surgery"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold">
                  Procedure Type
                </label>
                <select
                  value={procedureType}
                  onChange={(e) => setProcedureType(e.target.value)}
                  className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                >
                  <option value="">Select procedure type</option>
                  <option value="Surgical">Surgical</option>
                  <option value="Non-surgical">Non-surgical</option>
                  <option value="Preventive">Preventive</option>
                  <option value="Therapeutic">Therapeutic</option>
                  <option value="Diagnostic">Diagnostic</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold">Outcome</label>
                <textarea
                  rows={3}
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value)}
                  placeholder="Describe the outcome of the treatment..."
                  className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
            </>
          )}

          {/* Medication Fields */}
          {recordType === "medication" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-bold">
                  Medication Name <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={medicationName}
                  onChange={(e) => setMedicationName(e.target.value)}
                  placeholder="e.g. Amoxicillin, Metronidazole"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-bold">
                    Dosage <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    placeholder="e.g. 50mg"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold">
                    Frequency <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    placeholder="e.g. Twice daily"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold">Duration</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. 7 days, 2 weeks"
                  className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold">
                  Administration Instructions
                </label>
                <textarea
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. Give with food, avoid dairy products..."
                  className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>
            </>
          )}

          {/* Observation Fields */}
          {recordType === "observation" && (
            <>
              <div>
                <label className="mb-1 block text-sm font-bold">
                  Symptoms Observed
                </label>
                <textarea
                  rows={2}
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="e.g. Sneezing, coughing, lethargy..."
                  className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-bold">
                  Behavior Changes
                </label>
                <textarea
                  rows={2}
                  value={behavior}
                  onChange={(e) => setBehavior(e.target.value)}
                  placeholder="e.g. Less active, hiding, more vocal..."
                  className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-bold">
                    Appetite
                  </label>
                  <select
                    value={appetite}
                    onChange={(e) => setAppetite(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                  >
                    <option value="">Select</option>
                    <option value="Normal">Normal</option>
                    <option value="Increased">Increased</option>
                    <option value="Decreased">Decreased</option>
                    <option value="Not eating">Not eating</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-sm font-bold">
                    Energy Level
                  </label>
                  <select
                    value={energyLevel}
                    onChange={(e) => setEnergyLevel(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
                  >
                    <option value="">Select</option>
                    <option value="Normal">Normal</option>
                    <option value="High">High</option>
                    <option value="Low">Low</option>
                    <option value="Very low">Very low</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Note Fields - just description */}
          {recordType === "note" && (
            <div className="rounded-md border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-600">
              For notes, just use the description field below. You can add any
              general information here.
            </div>
          )}

          {/* Description (common for all types) */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the diagnosis, treatment, medication, or observation..."
              className="w-full resize-none rounded-md border border-gray-300 px-3 py-2 outline-none transition focus:border-accent focus:ring-1 focus:ring-accent"
            />
          </div>

          {/* Attachment */}
          <div>
            <label className="mb-1 block text-sm font-bold">
              Attachment (optional)
            </label>
            <div className="flex items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                className="hidden"
                onChange={handleFileChange}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                <IconPaperclip size={16} />
                {attachment ? "Change file" : "Upload file"}
              </button>
              {attachment && (
                <span className="text-sm text-zinc-500">
                  {attachment.name.slice(0, 24)}
                  {attachment.name.length > 24 ? "..." : ""}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2 font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-accent px-4 py-2 font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Add Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
