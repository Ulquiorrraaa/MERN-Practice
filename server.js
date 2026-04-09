import express from "express";
import connectDb from "./db/connection.js";
import 'dotenv/config';
import userRoute from "./routes/user.js"
const app = express()
connectDb()

app.use(express.json())
app.use('/', userRoute)

app.listen(process.env.PORT, () => console.log(`Server is running at http://localhost:3000`))