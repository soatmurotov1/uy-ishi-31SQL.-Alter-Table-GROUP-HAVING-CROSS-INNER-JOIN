import { Router } from "express"
import { createComments, findComments, findOneComments, updateComments, deleteComments } from "../controller/comments.controller.js"
const routerComments = Router()




routerComments.post("/", createComments)
routerComments.get("/", findComments)
routerComments.get("/:id", findOneComments)
routerComments.put("/:id", updateComments)
routerComments.delete("/:id",  deleteComments)


export default routerComments