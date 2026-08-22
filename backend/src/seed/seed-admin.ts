import { container } from "tsyringe";
import { AdminModel } from "../features/user/user.model.js";
import { UserService } from "../features/user/user.service.js";

/**
 * Initializes an admin account if it does not exist
 * @returns
 */
export const seedAdmin = async (): Promise<void> => {
  try {
    const userService = container.resolve(UserService);

    const email = process.env.INIT_ADMIN_EMAIL || "admin@gmail.com";
    const password = process.env.INIT_ADMIN_PASSWORD || "admin123";

    const existing = await AdminModel.findOne({ email });

    if (existing) {
      console.log("Admin already exists. Skipping creation...");
      return;
    }

    const payload = {
      email,
      password,
      firstName: "Super",
      lastName: "Admin",
      location: "Metro Manila",
    };

    await userService.initAdminAccount(payload);
  } catch (error) {
    console.error(error);
  }
};
