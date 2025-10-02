import client from "../config/db.js";



export const createPosts = async (req, res) => {
    try {
        const { title, content, slug } = req.body
        if(!title || !content || !slug) {
            return res.status(400).json({ message: "Posts not writed"})
        }
        const query = `insert into posts (title, content, slug) values($1, $2, $3) returning *`
        const values = [title, content, slug ]
        const result = await client.query(query, values)
        res.status(200).json({ posts: result.rows[0]})

    }catch (err){
        console.log(err);   
    }
}

export const findPosts = async (req, res) => {
    try {
        const query = `select * from posts`
        const result = await client.query(query)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "No posts found"})
        }

        res.status(200).json({ posts: result.rows })
    } catch (err){
        console.log(err);    
    }
}

export const findOnePosts = async (req, res) => {
    try {
        const { id }= req.params
        const query = `select * from posts where id = $1`
        const values = [id]
        const result = await client.query(query, values)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "Posts not found"})
        }

        res.status(200).json({ posts: result.rows[0]})
    }  catch (err){
        console.log(err);      
    }
}

export const updatePosts = async (req, res) => {
    try {
        const { id} = req.params
        const { title, content, slug} = req.body
        if(!id || !title || !slug ) {
            return res.status(400).json({ message: "id, title and slug required"})
        }

        const query = `update posts set title = $1, content = $2, slug = $3 where id= $4 returning * `
        const values = [title, content, slug, id]  
        const result = await client.query(query, values)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "Posts not found"})

        }
        res.status(200).json({ posts: result.rows[0]})
    } catch (err) {
        console.log(err);
    }
}

export const deletePosts = async (req, res) => {
    try {
        const { id } = req.params
        const result = await client.query(`delete from posts where id = $1 returning *`, [id])
    
        if(result.rows.length == 0) {
            return res.status(404).json({ message: "posts not found"})

        }
        res.status(200).json({delated: result.rows[0]})
        

    } catch (err) {
        console.log(err);
    }
}

