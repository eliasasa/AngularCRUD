import mysql2 from "mysql2";

export const db = mysql2.createConnection({
    host: 'localhost',
    database: 'AngularCRUD',
    user: 'root',
    password: 'ElS4@2006NtSnoopY'
});