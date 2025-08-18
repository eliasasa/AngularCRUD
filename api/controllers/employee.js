import {db} from "../db.js"

export const getEmployees = (_, res) => {
    const q = "SELECT * FROM employees";

    db.query(q, (err, data) => {
        return err ? res.json(err) : res.status(200).json(data);
    })
    
}