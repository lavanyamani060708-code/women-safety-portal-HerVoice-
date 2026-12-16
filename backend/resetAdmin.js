
require("dotenv").config();

const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Admin = require("./models/Admin");

async function resetAdmin() {
  try {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password || !process.env.JWT_SECRET) {
      throw new Error(
        "ADMIN_EMAIL, ADMIN_PASSWORD and JWT_SECRET must be set in .env"
      );
    }

    await connectDB();

    const hashedPassword = await bcrypt.hash(password, 12);

    await Admin.findOneAndUpdate(
      { email },
      {
        $set: {
          email,
          password: hashedPassword,
          role: "admin"
        },
        $setOnInsert: {
          name: "Administrator"
        }
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    console.log("Admin account reset successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Admin reset failed:", error.message);
    process.exit(1);
  }
}

resetAdmin();
