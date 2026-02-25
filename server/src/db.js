const mongoose = require('mongoose')

const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Mongoose connected to DB 🔗');
}

const disconnectDB = async () => {
    try {
        await mongoose.disconnect()
        console.log('⚠️  Mongoose Disconnected');
    } catch (error) {
        console.log("⛔ Failed to Disconnect from DB");
    }
}

mongoose.connection.on("disconnect", () => {
    console.log("disconnected");
})

module.exports = {
    connectDB,
    disconnectDB
}