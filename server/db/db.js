const mongoose = require("mongoose");

const ConnectDb = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);

        const connection = mongoose.connection;

        connection.on("connected", () => console.log("MongoDb onnnected"));
        connection.on("disconnected", () => console.log("Mongo disconnected ⚠️"));
        connection.on("error", (err) => {
            console.log("Mongodb connection error error ❌", err)
            process.exit()
        });
        
    } catch (error) {
        console.log("mongoose not connected",error)
    }
}

module.exports = ConnectDb;