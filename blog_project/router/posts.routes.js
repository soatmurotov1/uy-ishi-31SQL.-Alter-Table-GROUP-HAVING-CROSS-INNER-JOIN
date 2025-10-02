import { Router } from "express"
import { createPosts, findPosts, findOnePosts, updatePosts, deletePosts } from "../controller/posts.controller.js"
const routerPosts = Router()



routerPosts.post("/", createPosts)
routerPosts.get("/", findPosts)
routerPosts.get("/:id", findOnePosts)
routerPosts.put("/:id", updatePosts)
routerPosts.delete("/:id",  deletePosts)


export default routerPosts