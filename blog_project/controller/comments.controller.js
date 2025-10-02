import client from "../config/db.js";



export const createComments = async (req, res) => {
    try {
        const { content, post_id, user_id } = req.body
        if(!content || !post_id || !user_id) {
            return res.status(400).json({ message: "Comment not writed"})
        }
        const query = `insert into comments (content, post_id, user_id) values($1, $2, $3) returning *`
        const values = [content, post_id, user_id]
        const result = await client.query(query, values)
        res.status(200).json({ comments: result.rows[0]})

    }catch (err){
        console.log(err);   
    }
}

export const findComments = async (req, res) => {
    try {
        const query = `select * from comments`
        const result = await client.query(query)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "No comment found"})
        }

        res.status(200).json({ comments: result.rows })
    } catch (err){
        console.log(err);    
    }
}

export const findOneComments = async (req, res) => {
    try {
        const { id } = req.params
        const query = `select * from comments where id = $1`
        const values = [id]
        const result = await client.query(query, values)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "Comments not found"})
        }

        res.status(200).json({ comments: result.rows[0]})
    }  catch (err){
        console.log(err);      
    }
}

export const updateComments = async (req, res) => {
    try {
        const { id } = req.params
        const content = req.body
        if(!id || !content ) {
            return res.status(400).json({ message: "id and content required"})
        }

        const query = `update comments where set content =$1 where id = $2 returning * `
        const result = await client.query(query, values)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "comment not found"})

        }
        res.status(200).json({ comments: result.rows[0]})
    } catch (err) {
        console.log(err);
    }
}

export const deleteComments = async (req, res) => {
    try {
        const { id } = req.params
        if(!id) {
            return res.status(400).json({ message: "id required"})
        }
        const query = `delate from comments where id = $1 returning *`

        const result = await client.query(query, values)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "comment not found"})

        }
        res.status(200).json({delated: result.rows[0]})


    } catch (err) {
        console.log(err);
    }
}

