import express from "express";
import { startCronJob } from "./schedulers/schedulers.js";
const app = express();

startCronJob();

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
