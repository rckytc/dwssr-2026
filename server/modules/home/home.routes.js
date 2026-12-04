import express from "express";
import { renderHome } from "./home.controller.js";

const homeRouter = express.Router();

homeRouter.get("/", renderHome);

export default homeRouter;