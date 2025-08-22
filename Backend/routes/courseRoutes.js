import express from "express";
import { getCaurses } from "../controller/courseController.js";

const route = express.Router();

route.get("/", getCaurses);

export default route;
