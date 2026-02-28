import mongoose from "mongoose";
import User from "./model/userModel.js";

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect("mongodb://localhost:27017/crud_app");
    console.log("MongoDB connected for seeding...");

    // Clear existing users
    await User.deleteMany({});
    console.log("Cleared existing users");

    // Sample user data
    const sampleUsers = [
      {
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "1234567890",
        image: "https://i.pravatar.cc/150?img=1",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        phone: "9876543210",
        image: "https://i.pravatar.cc/150?img=2",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "Michael Johnson",
        email: "michael.j@example.com",
        phone: "5555555555",
        image: "https://i.pravatar.cc/150?img=3",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "Emily Davis",
        email: "emily.davis@example.com",
        phone: "4444444444",
        image: "https://i.pravatar.cc/150?img=4",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "Robert Wilson",
        email: "robert.w@example.com",
        phone: "3333333333",
        image: "https://i.pravatar.cc/150?img=5",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "Sarah Brown",
        email: "sarah.brown@example.com",
        phone: "6666666666",
        image: "https://i.pravatar.cc/150?img=6",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "David Miller",
        email: "david.miller@example.com",
        phone: "7777777777",
        image: "https://i.pravatar.cc/150?img=7",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "Lisa Anderson",
        email: "lisa.anderson@example.com",
        phone: "8888888888",
        image: "https://i.pravatar.cc/150?img=8",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "James Taylor",
        email: "james.taylor@example.com",
        phone: "2222222222",
        image: "https://i.pravatar.cc/150?img=9",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      },
      {
        name: "Catherine White",
        email: "catherine.w@example.com",
        phone: "1111111111",
        image: "https://i.pravatar.cc/150?img=10",
        status: true,
        created_date: new Date().toLocaleString(),
        updated_date: new Date().toLocaleString()
      }
    ];

    // Insert sample users
    const result = await User.insertMany(sampleUsers);
    console.log(`✅ Successfully seeded ${result.length} users to database`);

    // Close the connection
    await mongoose.connection.close();
    console.log("MongoDB connection closed");

  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

// Run seed function
seedDatabase();
