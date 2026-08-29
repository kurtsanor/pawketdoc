import { injectable } from "tsyringe";
import { PetModel } from "./pet.model.js";
import { QueryFilter } from "mongoose";
import { Pet, PetSearchResultEntryDto } from "./pet.types.js";

@injectable() // Marks the class as a singleton to be managed by the engine
export class PetService {
  constructor() {}

  async create() {}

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
