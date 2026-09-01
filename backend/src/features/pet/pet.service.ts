import { injectable } from "tsyringe";
import { PetModel } from "./pet.model.js";
import {
  Pet,
  PetSearchResultEntryDto,
  NewPetDto,
  UpdatePetDto,
  SearchPetDto,
} from "./pet.types.js";
import {
  PetSchema,
  NewPetDtoSchema,
  UpdatePetDtoSchema,
} from "./pet.schema.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetService {
  constructor() {}

  async create(payload: NewPetDto) {
    const safePayload = PetSchema.safeParse(payload);

    if (!safePayload.success) {
      throw new Error(`Schema failure: ${safePayload.error.message}`);
    }

    return await PetModel.create(safePayload.data);
  }

  async update(petId: string, payload: UpdatePetDto) {
    if (Object.keys(payload).length === 0) {
      // Callers should handle this Error instead of relying on some default value.
      throw new Error("Nothing to update.");
    }

    var safePayload = UpdatePetDtoSchema.safeParse(payload);

    if (!safePayload.success) {
      throw new Error(
        `Pet update schema failure: ${safePayload.error.message}`,
      );
    }

    var petDocument = await PetModel.findByIdAndUpdate(petId, safePayload.data);

    if (petDocument == null) {
      throw new Error(`Pet of ID ${petId} is not recognized in the database.`);
    }

    return petDocument;
  }

  async remove(petId: string) {
    console.log(petId);
    const removedDocument = await PetModel.findByIdAndDelete(petId);

    // Don't silently handle this. I had to figure out why pet docs are not deleted for half an hour.
    if (!removedDocument) {
      throw new Error("Pet document does not exist.");
    }

    return removedDocument;
  }

  async search(
    parameters: SearchPetDto,
    entryCount: number = 20,
    pageSize: number = 1,
    verbosity: "names" | "profile" | "full" = "full",
  ): Promise<PetSearchResultEntryDto[]> {
    var fieldSelection;

    console.log(parameters.userId);

    switch (verbosity) {
      case "full":
        return await PetModel.find(parameters)
          .skip(entryCount * (pageSize - 1))
          .limit(pageSize)
          .lean();

      case "names":
        fieldSelection = "userId name";
      case "profile":
        fieldSelection = "userId name gender photoUrl";
    }

    return await PetModel.find(parameters)
      .select(fieldSelection)
      .skip(entryCount * (pageSize - 1))
      .limit(pageSize)
      .lean();
  }

  async findById(petId: string): Promise<Pet | null> {
    return await PetModel.findById(petId).lean();
  }
}
