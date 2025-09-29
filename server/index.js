const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv")
const bodyParser = require("body-parser");
const ConnectDb = require("./db/db.js");
const authRouter = require("./routes/auth-routes.js")

dotenv.config()


const app = express();
// initilize the cors policy
app.use(cors({
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE","PATCH"], 
    credentials: true 
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

// route defined here 
app.use("/api/ff/user/", authRouter);

const PORT = process.env.PORT || 4000;
ConnectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`server run on PORT ${PORT}`)
    })
})