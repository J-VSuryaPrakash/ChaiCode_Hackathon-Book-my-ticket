import app from "./app.js";
import connectDB from "./common/config/db.config.js";

const PORT = process.env.PORT || 8080;

const startServer = async () => {
  await connectDB(); 

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();