import { inject, injectable } from "tsyringe";
import { PetModel } from "./pet.model.js";
import {
  Pet,
  NewPetDto,
  UpdatePetDto,
  SearchPetDto,
  PaginatedPets,
} from "./pet.types.js";
import { UploadService } from "../../lib/upload.service.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetService {
  constructor(@inject(UploadService) private uploadService: UploadService) {}

  /**
   * Creates a new pet.
   * @param payload the data for the new pet, adhering to the NewPetDto structure.
   * @returns a promise resolving to the created pet document.
   */
  async create(payload: NewPetDto): Promise<Pet> {
    let url;

    /**
     * If a photo is provided in the payload,
     * upload it to the cloud storage and retrieve the URL.
     */
    if (payload.photo) {
      // Upload the photo and get the URL
      url = await this.uploadService.uploadFile(
        payload.photo,
        "pawketdoc/pet_profiles",
      );
    }

    return await PetModel.create({
      name: payload.name,
      userId: payload.userId,
      gender: payload.gender,
      birthdate: payload.birthdate,
      species: payload.species,
      breed: payload.breed,
      photoUrl: url?.secure_url,
      isNeutered: payload.isNeutered,
      biography: payload.biography,
    });
  }

  /**
   * Updates an existing pet's information.
   * @param petId the ID of the pet to be updated.
   * @param payload the data to update the pet with, adhering to the UpdatePetDto structure.
   * @returns the updated pet document.
   */
  async update(petId: string, payload: UpdatePetDto) {
    if (Object.keys(payload).length === 0) {
      // Callers should handle this Error instead of relying on some default value.
      throw new Error("Nothing to update.");
    }

    /**
     * Check if the pet document exists and if the requester is the owner of the pet.
     */
    const existingPet = await PetModel.findById(petId);
    if (!existingPet) {
      throw new Error("Pet document does not exist.");
    }

    if (existingPet.userId.toString() !== payload.userId?.toString()) {
      throw new Error("Unauthorized: You are not the owner of this pet.");
    }

    /**
     * If a new photo is provided in the payload,
     * upload it to the cloud storage and update the pet's photoUrl.
     * Otherwise, retain the existing photoUrl.
     */
    let updatedPhoto;
    if (payload.photo) {
      // Upload the new photo and get the URL
      const url = await this.uploadService.uploadFile(
        payload.photo,
        "pawketdoc/pet_profiles",
      );
      updatedPhoto = url.secure_url;
    }

    /**
     * Merge the existing pet document with the new payload.
     * If a new photo was uploaded, update the photoUrl.
     */
    Object.assign(existingPet, payload);
    if (updatedPhoto !== undefined) {
      existingPet.photoUrl = updatedPhoto;
    }

    /**
     * Save the updated pet document to the database and return it.
     */
    return await existingPet.save();
  }

  async remove(petId: string) {
    // TODO: Invalidate delete requests by users who do not
    // own this pet.
    const removedDocument = await PetModel.findByIdAndDelete(petId);

    // Don't silently handle this. I had to figure out why pet docs are not deleted for half an hour.
    if (!removedDocument) {
      throw new Error("Pet document does not exist.");
    }

    return removedDocument;
  }

  async search(
    parameters: SearchPetDto,
    limit: number = 3,
    page: number = 1,
    verbosity: "names" | "profile" | "full" = "full",
  ): Promise<PaginatedPets> {
    var fieldSelection;

    switch (verbosity) {
      case "full":
        fieldSelection = ""; // Select all fields
        break;
      case "names":
        fieldSelection = "userId name";
        break;
      case "profile":
        fieldSelection = "userId name gender photoUrl";
        break;
    }

    const [pets, totalItems] = await Promise.all([
      PetModel.find(parameters)
        .select(fieldSelection)
        .skip(limit * (page - 1))
        .limit(limit)
        .lean(),
      PetModel.countDocuments(parameters),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return {
      pets,
      pagination: {
        total: totalItems,
        page: page,
        pages: totalPages,
      },
    };
  }

  /**
   * Finds a pet by its ID.
   * @param petId the ID of the pet to find
   * @returns the pet document or null if not found
   */
  async findById(petId: string): Promise<Pet | null> {
    return await PetModel.findById(petId).lean();
  }

  /**
   * Finds all pets associated with a specific user ID.
   * @param userId the ID of the user whose pets are to be retrieved
   * @returns the list of pets associated with the user or null if none are found
   */
  async findAllByUserId(userId: string): Promise<Pet[] | null> {
    return await PetModel.find({ userId }).lean();
  }

  /**
   * Finds a pet by its ID and ensures that the requester is the owner of the pet.
   * @param petId the ID of the pet to find
   * @param userId the ID of the user making the request
   * @returns the pet document if found and owned by the user, or null if not found or not owned by the user
   */
  async findByIdOwnedBy(petId: string, userId: string): Promise<Pet | null> {
    return await PetModel.findOne({ _id: petId, userId }).lean();
  }

  /**
   * Counts the number of pets associated with a specific user ID.
   * @param userId the ID of the user whose pets are to be counted
   * @returns the count of pets associated with the user
   */
  async countByOwnerId(userId: string) {
    return await PetModel.countDocuments({ userId });
  }
}
