import { NextFunction, Request, Response, Router} from "express";
import { container } from "tsyringe";
import authenticate from "../../middleware/auth.middleware.js";
import { validateRequest } from "../../middleware/validate.middleware.js";
import { PetController } from "./pet.controller.js";
import { NewPetDtoSchema, UpdatePetDtoSchema } from "./pet.schema.js";
import { authorizeRoles } from "../../middleware/role.middleware.js";

const router = Router();
const petController = container.resolve(PetController);

router.use(authenticate);


const noPeeking = (req : Request, res : Response, next : NextFunction) => {
    if (req.user == undefined) {
        return res.status(401).json({ message : "Unauthorized"})
    }
    
    const masqueradingAs = (req.query?.userId ? req.query?.userId : req.body?.userId)
    
    // console.log(
    //     `Who's peeking? : ${req.user?.userId}
    //     \t| Masquerading as who? : ${masqueradingAs}
    //     \t| Role : ${req.user.role} (OWNER exact: ${req.user.role === "OWNER"})
    //     \t| Mismatched? : ${masqueradingAs !== req.user.userId}`);

    if (masqueradingAs == undefined) {
        console.log("Accept only self")
        req.body.userId = req.user.userId
    } else if (
        masqueradingAs !== req.user.userId
        && req.user.role === "OWNER"
    ) {
        return res.status(401).json({ message : "Unauthorized"})
    } else {
        req.query.userId = masqueradingAs
        req.body.userId = masqueradingAs
    }

    next()
}


router.get(
    "/:id/search",
    authenticate,
    noPeeking,
    petController.search
);

// TODO: Should non-owners be able to add/manage/delete pets of not only their own,
// but somebody else's?

router.post(
    "/:id/create",
    authenticate,
    authorizeRoles("OWNER"), // TODO: Who else should be able to create pets?
    noPeeking,
    validateRequest(NewPetDtoSchema),
    petController.create
);

router.patch(
    "/:id/update/:petId",
    authenticate,
    authorizeRoles("OWNER"), // TODO: Who else should be able to update pets?
    noPeeking,
    validateRequest(UpdatePetDtoSchema),
    petController.update
);

router.delete(
    "/:id/remove/:petId",
    authenticate,
    authorizeRoles("OWNER"), // TODO: Who else should be able to delete pets?
    petController.remove
);

export default router;


