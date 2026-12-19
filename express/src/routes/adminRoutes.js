// Admin routes. Mounted at /api/admin.

const express = require("express");
const router = express.Router();


const adminController = require("../controllers/adminController");
const { authenticate, requireAdmin } = require("../controllers/authMiddleware"); router.get("/users", authenticate, requireAdmin, adminController.listUsers);
// TODO: Import and connect the controller after authenticate and requireAdmin, in that order.
// TODO: Complete the router get request
// router.get("/users", ... , adminController.listUsers);

module.exports = router;

