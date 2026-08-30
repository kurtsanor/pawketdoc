import { QueryFilter, Types } from "mongoose";

import { Pet, SearchPetDto } from "../pet.types.js";


export class PetQueryBuilder {
    private query : SearchPetDto = {};


    private static assert_dateIsOld(date : Date, message : string = `Date assertion failed (given : ${date})`) {
        if (date > new Date()) {
            throw Error(`${message}`)
        }
    }


    public nameMatches(plainTextName : string | RegExp) : PetQueryBuilder {
        this.query.name = plainTextName;
        return this;
    }

    public nameContains(word : string, caseSensitive : boolean = false) : PetQueryBuilder {
        this.query.name = RegExp(`.*${word}.*`, caseSensitive? 'i' : '')
        return this;
    }


    public gender(is : string | null) : PetQueryBuilder {
        if (is == null) {
            if (this.query.hasOwn("gender")) {
                delete this.query.gender
            }
            
            return this;
        }

        const lowercasedGender : string = is.toLowerCase();

        if (lowercasedGender.startsWith('m')) {
            this.query.gender = "Male"
        } else if (lowercasedGender.startsWith('f')) {
            this.query.gender = "Female"
        } else {
            throw Error(`Given gender "${is}" is not, or cannot be deduced into, "Male" or "Female".`)
        }

        return this;
    }


    public birthdateIs(date : Date) {
        PetQueryBuilder.assert_dateIsOld(date, "Birthdate must be before today")
        this.query.birthdate = date
    }

    public birthdateBetween(from : Date, to : Date) {
        PetQueryBuilder.assert_dateIsOld(from, `First date must be before today (given : ${from})`)
        PetQueryBuilder.assert_dateIsOld(to, `Last date must be before today (given : ${to})`)

        if (from.valueOf() >= to.valueOf()) {
            throw Error(`Dates are inverted or out of order (given: ${from}, ${to})`)
        }

        this.query.birthdate = {
            $lte : from,
            $gte : to,
        }
    }


    // TODO: Species is limited to dogs and cats as specified in the type. Should
    // we remove such restrictions by replacing the enum type to strings?
    public ofSpecies(species : "Dog" | "Cat") {
        this.query.species = species
    }

    public ofBreed(breed : string) {
        this.query.breed = (breed == null || !breed.trim())
            ? "Unknown" // TODO: Default string?
            : breed // TODO: String limit?
    }


    public ownedBy(user : string) {
        var userId = new Types.ObjectId(user)
        this.query.userId = userId
    }


    public get() : QueryFilter<Pet> {
        return this.query
    }
}