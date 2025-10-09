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
const allowedOrigins = [
    process.env.CLIENT_URL
];

app.use(
    cors({
        origin: function (origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                callback(null, true);
            } else {
                callback(new Error("Not allowed by CORS"));
            }
        },
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        credentials: true,
    })
);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ Routes
app.use("/api/ff/user", authRouter);
app.use("/api/ff/admin", roomRouter);

app.get("/", (req, res) => {
    res.send("Server is running fine 🚀");
});

const PORT = process.env.PORT || 4000;
ConnectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});
