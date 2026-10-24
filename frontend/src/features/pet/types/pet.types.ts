export type Pet = {
  _id: string;
  name: string;
  species: string;
  gender: "Male" | "Female";
  breed: string;
  birthdate: Date;
  isNeutered: boolean;
  weight?: number;
  weightUpdatedAt?: string;
  biography?: string; // Optional field for the pet's biography
  photoUrl?: string; // Optional field for the pet's photo URL
  userId: string; // ID of the user who owns the pet
  createdAt: string;
  updatedAt: string;
};

export type UpdatePetDto = {
  petId: string;
  data: FormData;
};

// export type CreatePetRequest = Omit<
//   Pet,
//   "_id" | "createdAt" | "updatedAt" | "photoUrl" | "userId"
// > & {};

export type PaginatedPets = {
  pets: Pet[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
};
