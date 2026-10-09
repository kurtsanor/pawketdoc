export type VaccineOption = {
  _id: string;
  vaccineName: string;
  species: "Dog" | "Cat";
  isVerified: boolean;
  manufacturerIds: { _id: string; manufacturerName: string; isVerified: boolean }[];
};
