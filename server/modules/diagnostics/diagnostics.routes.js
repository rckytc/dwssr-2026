import express from "express";
import {
  testException,
  testLogs,
  testRejection,
} from "./diagnostics.controller.js";

const router = express.Router();

router.get("/test-logs", testLogs);

if (process.env.NODE_ENV !== "production") {
  router.get("/test-exception", testException);
  router.get("/test-rejection", testRejection);
}

export default router;