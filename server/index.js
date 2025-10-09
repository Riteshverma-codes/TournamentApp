const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv")
const bodyParser = require("body-parser");
const ConnectDb = require("./db/db.js");
const authRouter = require("./routes/auth-routes.js")
const roomRouter = require("./routes/room-route.js")

dotenv.config()


const app = express();
// initialize the cors policy
app.use(cors({
    origin: [ process.env.CLIENT_URL||"http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

// route defined here 
app.use("/api/ff/user/", authRouter);
app.use("/api/ff/admin/", roomRouter);

const PORT = process.env.PORT || 4000;
ConnectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`server run on PORT ${PORT}`)
    })
})