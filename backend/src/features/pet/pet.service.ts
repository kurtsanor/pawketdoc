import { injectable } from "tsyringe";
import { PetModel } from "./pet.model.js";
import { QueryFilter } from "mongoose";
import { Pet, PetSearchResultEntryDto, NewPetDto, UpdatePetDto } from "./pet.types.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetService {
  constructor() {}

  public async create(payload : NewPetDto) {
    if (payload.birthdate > new Date()) {
      throw new Error(`Birth dates cannot be in the future (given: ${payload.birthdate}`)

    // TODO: Is there specific treatment to each of these fields?
    } else if (!payload.breed.trim()) {
      throw new Error(`Given breed is empty`)

    } else if (!payload.name.trim()) {
      throw new Error(`Given name is empty`)

    // TODO: Do we limit the length of these string fields? 
    } else if (payload.name.length > 256) {
      throw new Error(`Given name exceeds 256 characters`)

    } else if (payload.breed.length > 256) { // TODO: Surely this shouldn't be limited, right?
      throw new Error(`Given species exceeds 256 characters`)
    }

    return await PetModel.create(payload)
  }


  public async update(petId : string, payload : UpdatePetDto) {
    if (Object.keys(payload).length === 0) {
      // Callers should handle this Error instead of relying on some default value.
      throw new Error("Nothing to update.")
    }
    
    var petDocument = await PetModel.findByIdAndUpdate(petId, payload)
    
    if (petDocument == null) {
      throw new Error(`Pet of ID ${petId} is not recognized in the database.`)
    }

    return petDocument
  }


  public async remove(petId : string) {
    return await PetModel.findByIdAndDelete(petId)
  }


  public async search(
    parameters : QueryFilter<Pet>,
    entryCount : number = 20,
    pageSize : number = 1,
    verbosity : "names" | "profile" | "full" = "full"
  ) : Promise<PetSearchResultEntryDto[]> {
    var fieldSelection

    switch (verbosity) {
      case "full" :
        return await PetModel.find(parameters)
          .skip(entryCount * (pageSize - 1))
          .limit(pageSize)
          .lean()
      
      case "names" : fieldSelection = "userId name"
      case "profile" : fieldSelection = "userId name gender photoUrl"
    }
    
    return await PetModel.find(parameters)
      .select(fieldSelection)
      .skip(entryCount * (pageSize - 1))
      .limit(pageSize)
      .lean()
  }
}
