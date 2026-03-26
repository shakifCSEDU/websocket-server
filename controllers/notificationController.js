const {getDriverSocket} = require("../services/driverService")
const {io} = require('../config/appConfig');

const notifyDrivers = async (req, res) => {
    try {
        const {rideId, rideInfo, driverIds} = req.body;
        const notificationData = {
            rideId,
            rideInfo,
            timestamp: new Date().toISOString(),
        }

        const notifiedDrivers = [];
        const failedDrivers = [];

        for (const driverId of driverIds) {
            const socketId = await getDriverSocket(driverId);
            if (socketId) {
                io.to(socketId).emit("new-ride-notification", notificationData);
                notifiedDrivers.push(driverId);
            } else {
                failedDrivers.push(driverId);
            }
        }
        const result = {notifiedDrivers, failedDrivers, totalNotified: notifiedDrivers.length};
        res.status(200).send({
            data: {rideId, ...result},
            success: true,
            error: null,
            message: "Successfully notified drivers"
        });
    } catch (e) {
        console.error(e);
        res.status(500).send({
            data: null,
            success: false,
            error: e.message,
            message: "Failed to notify drivers"
        });
    }

}
const removeRideNotification = async (req, res) => {

}
module.exports = {notifyDrivers, removeRideNotification};