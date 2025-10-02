import express, { json } from "express"
import routerComments from "./router/comments.routes.js"
import routerPosts from "./router/posts.routes.js"
import routerUsers from "./router/users.routes.js"

const app = express()

app.use(express.json())

app.use("/comments", routerComments)
app.use("/posts", routerPosts)
app.use("/users", routerUsers)

app.listen(3000, () => {
    console.log("Server running on 3000");
    
})