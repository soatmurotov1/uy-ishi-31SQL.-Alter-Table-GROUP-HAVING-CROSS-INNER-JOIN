import { Router } from "express"
import { createUsers, findUsers, findOneUsers, updateUsers, deleteUsers } from "../controller/users.controller.js"
const routerUsers = Router()



routerUsers.post("/", createUsers)
routerUsers.get("/", findUsers)
routerUsers.get("/:id", findOneUsers)
routerUsers.put("/:id", updateUsers)
routerUsers.delete("/:id",  deleteUsers)


export default routerUsers