const express = require("express")

const {
  getAuthToken,
  getDepots,
  getVehicles,
  getNotifications,
  createLogs
} = require("../services/apiService")

const router = express.Router()

router.post("/auth", getAuthToken)
router.get("/depots", getDepots)
router.get("/vehicles", getVehicles)
router.get("/notifications", getNotifications)
router.post("/logs", createLogs)

module.exports = router