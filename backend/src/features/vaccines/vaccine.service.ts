import { injectable } from "tsyringe";
import { VaccineModel } from "./vaccine.model.js";
import { ManufacturerModel } from "./manufacturer/manufacturer.model.js";
import type { VaccineSpecies } from "./vaccine.types.js";

@injectable()
export class VaccineService {
  async findAvailable(species: VaccineSpecies) {
    return VaccineModel.find({ species, isActive: true })
      .select("vaccineName species manufacturerIds isVerified")
      .populate({
        path: "manufacturerIds",
        match: { isActive: true },
        select: "manufacturerName isVerified",
      })
      .sort({ vaccineName: 1 })
      .lean();
  }

  async assertSelection(
    species: string,
    vaccineName: string,
    manufacturerName: string,
  ) {
    if (species !== "Dog" && species !== "Cat") {
      throw Object.assign(new Error("Species must be Dog or Cat"), { status: 400 });
    }
    const manufacturer = await ManufacturerModel.findOne({
      manufacturerName,
      isActive: true,
    });
    const vaccine = manufacturer && await VaccineModel.exists({
      vaccineName,
      species,
      isActive: true,
      manufacturerIds: manufacturer._id,
    });
    if (!vaccine) {
      throw Object.assign(
        new Error("Select an active vaccine and one of its active manufacturers for this pet's species"),
        { status: 400 },
      );
    }
  }
}
