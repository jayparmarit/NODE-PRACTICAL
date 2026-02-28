import mongoose from "mongoose";

/**
 * Connect to MongoDB
 * @param {string} mongoUri - MongoDB connection URI
 * @returns {Promise} - Returns connection promise
 */
export const connectDB = async (mongoUri) => {
  try {
    const connection = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
    });

    console.log(`✅ MongoDB connected to: ${connection.connection.host}`);
    return connection;
  } catch (err) {
    console.error(`❌ MongoDB connection error: ${err.message}`);
    process.exit(1);
  }
};

/**
 * Disconnect from MongoDB
 * @returns {Promise}
 */
export const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  } catch (err) {
    console.error(`Error disconnecting MongoDB: ${err.message}`);
  }
};

export default mongoose;
