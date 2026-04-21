import express from "express";
import productRoutes from "./src/routes/products.js";
import cookieParser from "cookie-parser";
import cors from "cors";

//Creo una constante que guarde Express
const app = express();

app.use(cors({
    origin: ["http//localhost:5173", "http//localhost:5174"],
    credentials: true
}));

app.use(cookieParser());

//Que acepte los json desde postman
app.use(express.json());

app.use("/api/products", productRoutes);

export default app;
