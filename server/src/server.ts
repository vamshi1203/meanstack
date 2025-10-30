import * as dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { connectToDatabase } from "./database";
import { employeeRouter } from "./employee.routes";

// Load environment variables from the .env file, where the ATLAS_URI is configured
dotenv.config();

const { MONGO_URI } = process.env;

if (!MONGO_URI) {
  console.error(
    "No ATLAS_URI environment variable has been defined in config.env"
  );
  process.exit(1);
}

connectToDatabase(MONGO_URI)
  .then(() => {
    const app = express();
    app.use(cors());
    app.use("/employees", employeeRouter);

    // start the Express server
    const port = Number(process.env.PORT) || 5000;
    const host = "0.0.0.0";
    app.listen(port, host, () => {
      console.log(`Server running at http://${host}:${port}...`);
    });
  })
  .catch((error) => console.error(error));
