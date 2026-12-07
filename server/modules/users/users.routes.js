import express from "express";
import { getUsers } from "./users.controller.js";

const usersRouter = express.Router();

router.get("/", getUsers);

export default usersRouter;
