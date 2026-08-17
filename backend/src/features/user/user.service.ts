import { injectable } from "tsyringe";
import { LguModel, OwnerModel, UserModel, VetModel } from "./user.model.js";
import { CreateUserDto } from "./user.types.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class UserService {
  constructor() {}

  /**
   * Creates a new user based on the provided payload and role.
   * @param payload data containing user information, including the role (OWNER, VETERINARIAN, LGU)
   * @returns a promise resolving to the created user
   */
  async create(payload: CreateUserDto): Promise<any> {
    const isExistingEmail = await UserModel.findOne({ email: payload.email });

    if (isExistingEmail) {
      throw new Error("Email already exists");
    }

    switch (payload.role) {
      case "VETERINARIAN":
        return await VetModel.create(payload);

      case "LGU":
        return await LguModel.create(payload);

      case "OWNER":
        return await OwnerModel.create({ enabled: true, ...payload });

      default:
        throw new Error("Invalid role");
    }
  }
}
