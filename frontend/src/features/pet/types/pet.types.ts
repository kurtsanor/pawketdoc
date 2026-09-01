export type Pet = {
  _id: string;
  name: string;
  species: string;
  breed: string;
  birthdate: string;
  photoUrl?: string; // Optional field for the pet's photo URL
  userId: string; // ID of the user who owns the pet
  createdAt: string;
  updatedAt: string;
};
