
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const connectDB = require("./config/db");

const Admin = require("./models/Admin");
const Resource = require("./models/Resource");

const authRoutes = require("./routes/authRoutes");
const resourceRoutes = require("./routes/resourceRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.status(200).send(
    "Women Support and Awareness Portal API is Running!"
  );
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);

// Start server
const startServer = async () => {
  try {
    // Connect MongoDB
    await connectDB();

    // Create default admin account
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("Admin credentials are missing in .env");
    }

    const existingAdmin = await Admin.findOne({ email });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(password, 10);

      await Admin.create({
        email: email,
        password: hashedPassword
      });

      console.log("Default Admin Created Successfully!");
    } else {
      console.log("Admin Account Already Exists!");
    }

    // Insert sample resources
    const resourceCount = await Resource.countDocuments();

    if (resourceCount === 0) {
      await Resource.insertMany([
        {
          title: "Women's Rights Awareness",
          category: "Legal Awareness",
          description: "Learn about women's rights and equality.",
          content: "Every woman deserves dignity, equality and protection."
        },
        {
          title: "Personal Safety Awareness",
          category: "Safety",
          description: "Learn basic personal safety practices.",
          content: "Stay aware of your surroundings and seek trusted help."
        },
        {
          title: "Women Empowerment",
          category: "Empowerment",
          description: "Build confidence and independence.",
          content: "Education and awareness help women become independent."
        }
      ]);

      console.log("Sample Resources Added Successfully!");
    }

    // Start Express server
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log("-----------------------------------");
      console.log("Women Support Portal Backend");
      console.log(`Server running: http://localhost:${PORT}`);
      console.log("-----------------------------------");
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
