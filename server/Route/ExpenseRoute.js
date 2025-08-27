import {postData ,getData, deleteData} from "../Controller/ExpenseController.js"
import express from "express"
const route = express.Router();

route.post("/user", postData)
route.get("/users", getData)
route.delete("/delete/user/:id", deleteData)

export default route