onst axios = require("axios")
const getDepots = async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/depots`, {
      headers
    })

    res.json(response.data)
  } catch (error) {
    res.status(500).json(error.response.data)
  }
}

const getVehicles = async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/vehicles`, {
      headers
    })

    res.json(response.data)
  } catch (error) {
    res.status(500).json(error.response.data)
  }
}

const getNotifications = async (req, res) => {
  try {
    const response = await axios.get(`${BASE_URL}/notifications`, {
      headers
    })

    res.json(response.data)
  } catch (error) {
    res.status(500).json(error.response.data)
  }
}

const createLogs = async (req, res) => {
  try {
    const response = await axios.post(
      `${BASE_URL}/logs`,
      {
        stack: "backend",
        level: "info",
        package: "handler",
        message: "testing logs api"
      },
      {
        headers
      }
    )

    res.json(response.data)
  } catch (error) {
    res.status(500).json(error.response.data)
  }
}

module.exports = {
  getAuthToken,
  getDepots,
  getVehicles,
  getNotifications,
  createLogs
}