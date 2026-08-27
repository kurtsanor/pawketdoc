import { injectable } from "tsyringe";
import { PetSearchParametersDto } from "./pet.types.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetService {
  constructor() {}

  async create() {}

  async search(PetSearchParametersDto parameters) {}
}
