import cron from "node-cron";
import { sendSubscriptionEmailFinish } from "../jobs/sendSubcriptionFinishEmail.js";

export const startCronJob = () => {
  cron.schedule("*/5 * * * * *", sendSubscriptionEmailFinish);

  cron.schedule("*/1 * * * * *", () => {
    console.log("run every seconrd");
  });
};
