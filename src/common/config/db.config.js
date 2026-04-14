import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

let db;

const connectDB = async () => {
  try {
    const pool = new Pool({
      connectionString: process.env.DB_URL,
      ssl: { rejectUnauthorized: false },
    });

    await pool.query("SELECT NOW()");

    db = drizzle(pool);

    console.log("DB connected successfully");
  } catch (error) {
    console.error("DB connection failed:", error);
    process.exit(1);
  }
};

export { db };
export default connectDB;