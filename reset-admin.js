const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
require("dotenv").config({ path: ".env.local" });

async function resetAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const email = "erocialmedia@gmail.com";
    const newPassword = "Admin@123";

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const result = await mongoose.connection
      .collection("admins")
      .updateOne(
        { email },
        { $set: { password: hashedPassword } }
      );

    if (result.matchedCount === 0) {
      console.log("Admin account not found!");
    } else {
      console.log("Admin password updated successfully!");
    }

  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
}

resetAdmin();