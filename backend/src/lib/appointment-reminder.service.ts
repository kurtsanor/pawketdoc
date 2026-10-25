import cron from "node-cron";
import { AppointmentModel } from "../features/appointment/appointment.model.js";
import { RecordModel } from "../features/record/record.model.js";
import { EmailService } from "./email.service.js";
import { container } from "tsyringe";

const reminderTimezone =
  process.env.APPOINTMENT_REMINDER_TIMEZONE || "Asia/Manila";

type AppointmentReminder = {
  title: string;
  dateTime: Date;
  clinic: string;
  pet: { name: string };
  user: { email: string; firstName: string };
};

type VaccinationReminder = {
  title: string;
  vaccineName: string;
  nextDueDate: Date;
  pet: { name: string };
  user: { email: string; firstName: string };
};

const emailService = container.resolve(EmailService); // Resolve EmailService from the dependency injection container

const escapeHtml = (value: string): string =>
  value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character,
  );

const getTomorrowDate = (): string => {
  const todayParts = new Intl.DateTimeFormat("en-US", {
    timeZone: reminderTimezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const today = Object.fromEntries(
    todayParts
      .filter(({ type }) => type !== "literal")
      .map(({ type, value }) => [type, value]),
  ) as Record<string, string>;
  const tomorrow = new Date(
    `${today.year}-${today.month}-${today.day}T00:00:00Z`,
  );
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 1);

  return new Intl.DateTimeFormat("en-CA", {
    timeZone: reminderTimezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(tomorrow);
};

export const sendAppointmentReminders = async (): Promise<void> => {
  const tomorrow = getTomorrowDate();
  const reminders = await AppointmentModel.aggregate<AppointmentReminder>([
    {
      $addFields: {
        appointmentDate: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$dateTime",
            timezone: reminderTimezone,
          },
        },
      },
    },
    { $match: { appointmentDate: tomorrow } },
    {
      $lookup: {
        from: "pets",
        localField: "petId",
        foreignField: "_id",
        as: "pet",
      },
    },
    { $unwind: "$pet" },
    {
      $lookup: {
        from: "users",
        localField: "pet.userId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    { $match: { "user.enabled": true } },
    {
      $project: {
        title: 1,
        dateTime: 1,
        clinic: 1,
        pet: { name: 1 },
        user: { email: 1, firstName: 1 },
      },
    },
  ]);

  for (const reminder of reminders) {
    try {
      const title = escapeHtml(reminder.title);
      const petName = escapeHtml(reminder.pet.name);
      const clinic = escapeHtml(reminder.clinic);
      const firstName = escapeHtml(reminder.user.firstName);
      const appointmentTime = new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: reminderTimezone,
      }).format(reminder.dateTime);

      await emailService.send({
        to: reminder.user.email,
        subject: `Appointment reminder: ${reminder.title}`,
        text: `Hi ${reminder.user.firstName}, you have an appointment for ${reminder.pet.name} tomorrow at ${appointmentTime} at ${reminder.clinic}.`,
        html: `<p>Hi ${firstName},</p><p>This is a reminder that <strong>${petName}</strong> has an appointment tomorrow.</p><p><strong>${title}</strong><br />${appointmentTime}<br />${clinic}</p><p>Please contact the clinic if you need to reschedule.</p>`,
      });
    } catch (error) {
      console.error(
        `Failed to send appointment reminder to ${reminder.user.email}`,
        error,
      );
    }
  }
};

export const sendVaccinationReminders = async (): Promise<void> => {
  const tomorrow = getTomorrowDate();
  const reminders = await RecordModel.aggregate<VaccinationReminder>([
    {
      $match: {
        type: "Vaccination",
        nextDueDate: { $type: "date" },
      },
    },
    {
      $addFields: {
        dueDate: {
          $dateToString: {
            format: "%Y-%m-%d",
            date: "$nextDueDate",
            timezone: reminderTimezone,
          },
        },
      },
    },
    {
      $match: {
        dueDate: tomorrow,
      },
    },
    {
      $lookup: {
        from: "pets",
        localField: "petId",
        foreignField: "_id",
        as: "pet",
      },
    },
    { $unwind: "$pet" },
    {
      $lookup: {
        from: "users",
        localField: "pet.userId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    { $match: { "user.enabled": true } },
    {
      $project: {
        title: 1,
        vaccineName: 1,
        nextDueDate: 1,
        pet: { name: 1 },
        user: { email: 1, firstName: 1 },
      },
    },
  ]);

  for (const reminder of reminders) {
    try {
      const title = escapeHtml(reminder.title);
      const vaccineName = escapeHtml(reminder.vaccineName);
      const petName = escapeHtml(reminder.pet.name);
      const firstName = escapeHtml(reminder.user.firstName);
      const dueDate = new Intl.DateTimeFormat("en-US", {
        dateStyle: "medium",
        timeZone: reminderTimezone,
      }).format(reminder.nextDueDate);

      await emailService.send({
        to: reminder.user.email,
        subject: `Vaccination reminder: ${reminder.vaccineName}`,
        text: `Hi ${reminder.user.firstName}, ${reminder.pet.name}'s ${reminder.vaccineName} vaccination is due tomorrow (${dueDate}).`,
        html: `<p>Hi ${firstName},</p><p>This is a reminder that <strong>${petName}</strong>'s vaccination is due tomorrow.</p><p><strong>${title}</strong><br />${vaccineName}<br />Due ${dueDate}</p><p>Please contact your veterinarian if you need to schedule or reschedule.</p>`,
      });
    } catch (error) {
      console.error(
        `Failed to send vaccination reminder to ${reminder.user.email}`,
        error,
      );
    }
  }
};

export const startAppointmentReminderJob = (): void => {
  cron.schedule(
    "0 8 * * *",
    () => {
      void sendAppointmentReminders().catch((error) => {
        console.error("Appointment reminder job failed", error);
      });
      void sendVaccinationReminders().catch((error) => {
        console.error("Vaccination reminder job failed", error);
      });
    },
    { timezone: reminderTimezone },
  );

  console.log(
    `Appointment reminder job scheduled for 8:00 AM (${reminderTimezone})`,
  );
};
