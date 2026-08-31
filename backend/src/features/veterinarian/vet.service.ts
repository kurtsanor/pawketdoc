import { injectable } from "tsyringe";
import { VetAccessModel } from "./vetAccess.model.js";
import { PetModel } from "../pet/pet.model.js";
import {
  RecordModel,
  VaccinationRecordModel,
  MedicalExaminationRecordModel,
  TreatmentRecordModel,
  MedicationRecordModel,
  LaboratoryTestRecordModel,
  ProcedureRecordModel,
  ObservationRecordModel,
} from "../record/record.model.js";

const recordModelMap = {
  "Vaccination": VaccinationRecordModel,
  "Medical Examination": MedicalExaminationRecordModel,
  "Treatment": TreatmentRecordModel,
  "Medication": MedicationRecordModel,
  "Laboratory Test": LaboratoryTestRecordModel,
  "Procedure": ProcedureRecordModel,
  "Observation": ObservationRecordModel,
} as const;

@injectable()
export class VetService {
  getSharedPets = async (vetId: string) => {
    const grants = await VetAccessModel.find({ vetId, status: "active" }).populate("petId");
    return grants.map((g) => g.petId);
  };

  searchSharedPets = async (vetId: string, name: string) => {
    const grants = await VetAccessModel.find({ vetId, status: "active" });
    const petIds = grants.map((g) => g.petId);
    return PetModel.find({ _id: { $in: petIds }, name: { $regex: name, $options: "i" } });
  };

  /** Module 6: view all records for a shared pet */
  getRecordsForPet = async (petId: string) => {
    return RecordModel.find({ petId }).sort({ recordDate: -1 });
  };

  /** Module 6: add a record (diagnosis, treatment, vaccination, etc.) */
  addRecordForPet = async (vetId: string, petId: string, data: any) => {
    const Model = recordModelMap[data.type as keyof typeof recordModelMap];
    return Model.create({
      ...data,
      petId,
      userId: vetId,
    });
  };
}