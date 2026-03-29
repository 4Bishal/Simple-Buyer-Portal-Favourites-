import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"

import authRoutes from "./routes/auth.js"

import favouriteRoutes from "./routes/favourites.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);

// app.get("/test", (req, res) => {
//     res.send("Api is working");
// });


app.use("/api/favourites", favouriteRoutes);


const PORT = 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("DB connected");
        app.listen(PORT, () => console.log(`Server running on ${PORT}`));
    })
    .catch(err => console.log(err));

