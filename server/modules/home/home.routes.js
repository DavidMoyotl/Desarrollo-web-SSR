import express from "express";
import { renderHome } from "./home.controller.js";

const homeRouter = express.Router();

router.get("/", renderHome);

export default homeRouter;