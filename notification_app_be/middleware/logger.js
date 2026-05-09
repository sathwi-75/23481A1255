const axios = require("axios")

const Log = async (stack, level, packageName, message) => {
    try {

        const authResponse = await axios.post(
            "http://4.224.186.213/evaluation-service/auth",
            {
                email: "sathwikadigamarthi700@gmail.com",
                name: "Sathwika Digamarthi",
                rollNo: "23481A1255",
                accessCode: "xgAsNC",
                clientID: "d9cbb699-6a27-44a5-8d59-8b1befa816da",
                clientSecret: "tVJaaaRB5eXcRXeM"
            }
        )

        const token = authResponse.data.access_token

        await axios.post(
            "http://4.224.186.213/evaluation-service/logs",
            {
                stack,
                level,
                package: packageName,
                message
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )

        console.log("log created successfully")

    } catch (error) {
        console.log(error.response?.data || error.message)
    }
}

module.exports = Log