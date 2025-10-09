const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const ConnectDb = require("./db/db.js");
const authRouter = require("./routes/auth-routes.js");
const roomRouter = require("./routes/room-route.js");

dotenv.config();

const app = express();

// CORS setup 
const corsOptions = {
    origin: process.env.CLIENT_URL,
    methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
    Credentials: true
}

app.use(cors(corsOptions))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Routes
app.use("/api/ff/user", authRouter);
app.use("/api/ff/admin", roomRouter);

const PORT = process.env.PORT || 4000;
ConnectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on PORT ${PORT}`);
    });
});
