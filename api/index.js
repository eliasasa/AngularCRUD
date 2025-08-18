import express from "express";
import cors from "cors";
import employeesRoutes from "./routes/Employee.js"
const app = express();

app.use(express.json());
app.use(cors());

app.use('/', employeesRoutes)

app.listen(8800);

