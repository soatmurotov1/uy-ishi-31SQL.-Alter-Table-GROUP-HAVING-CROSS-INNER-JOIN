import client from "../config/db.js";



export const createUsers = async (req, res) => {
    try {
        const { first_name, email, last_name, password, phone_number, address } = req.body
        if(!first_name || !email || !last_name || !password || !phone_number || !address) {
            return res.status(400).json({ message: "first_name, email, last_name, password, phone_number, address not writed"})
        }
        const query = `insert into Users (first_name, email, last_name, password, phone_number, address) values($1, $2, $3, $4, $5, $6) returning *`
        const values = [first_name, email, last_name, password, phone_number, address]
        const result = await client.query(query, values)
        res.status(200).json({ Users: result.rows[0]})

    }catch (err){
        console.log(err);   
    }
}

export const findUsers = async (req, res) => {
    try {
        const query = `select * from users`
        const result = await client.query(query)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "No Users found"})
        }

        res.status(200).json({ users: result.rows })
    } catch (err){
        console.log(err);    
    }
}

export const findOneUsers = async (req, res) => {
    try {
        const { id } = req.params
        const query = `select * from users where id = $1`
        const values = [id]
        const result = await client.query(query, values)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "Users not found"})
        }

        res.status(200).json({ Users: result.rows[0]})
    }  catch (err){
        console.log(err);      
    }
}

export const updateUsers = async (req, res) => {
    try {
        const  { id } = req.params
        const { first_name, email, last_name, password, phone_number, address } = req.body
        if(!first_name || !email || !last_name || !password || !phone_number || !address) {
            return res.status(400).json({ message: "first_name, email, last_name, password, phone_number, address required"})
        }

        const query = `update Users set first_name = $1, email = $2, last_name = $3, password = $4, phone_number = $5, address = $6 where id= $7 returning * `
        const values = [first_name, email, last_name, password, phone_number, address, id]  
        const result = await client.query(query, values)

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "Users not found"})

        }
        res.status(200).json({ users: result.rows[0]})
    } catch (err) {
        console.log(err);
    }
}

export const deleteUsers = async (req, res) => {
    try {
        const { id }= req.params
        const result = await client.query(`delete from Users where id = $1 returning *`, [id])

        if(result.rows.length == 0) {
            return res.status(404).json({ message: "Users not found"})

        }
        res.status(200).json({delated: result.rows[0]})
        
    } catch (err) {
        console.log(err);
    }
}

