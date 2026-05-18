import express from "express"
import { configDotenv } from "dotenv";
import { connectToDb } from "./config/db.js";

configDotenv();

const app = express();
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`server started on port :${PORT}`);
    connectToDb()
})