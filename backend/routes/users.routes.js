import express from "express";
import {activeCheck, register} from "../controllers/user.controller";

const router = express.Router();

router.route("/register").post(register);
router.route("/active").get(activeCheck);