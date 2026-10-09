import "dotenv/config";
import app from "./app.js"; // Note the explicit .js extension required by NodeNext
import connectToDatabase from "./config/database.js";
import { seedAdmin } from "./seed/seed-admin.js";
import { seedVaccines } from "./seed/seed-vaccines.js";
import { startAppointmentReminderJob } from "./lib/appointment-reminder.service.js";

const PORT = process.env.PORT || 3000;

/**
 * Connects to db first, then seeds the admin account if it does not exist,
 * and starts the application server.
 */
connectToDatabase().then(async () => {
  await seedAdmin();
  await seedVaccines();
  startAppointmentReminderJob();
  app.listen(PORT, () => {
    console.log(`Server successfully broadcasting on http://localhost:${PORT}`);
  });
});
