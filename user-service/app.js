import express from "express";
import router from "./routes/user.route.js";
import cookieParser from "cookie-parser";
import connect from "./config/db.js";
import cors from "cors";
import morgan from "morgan";
import fs from "fs";
import path from "path";
// database connection
connect();
const app = express();
//middleware
app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

// setup the logger
app.use(morgan("dev"));
//rouitng middleware
app.use("/v1", router);

export default app;
