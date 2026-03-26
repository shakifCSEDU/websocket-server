const {redisClient} = require("../utils/redisClient");

const setDriverSocket = async (driverId, socketId) => {
    try {
        await redisClient.hSet('driverSockets', driverId, socketId);
    } catch (error) {
        throw error;
    }
};

const getDriverSocket = async (driverId) => {
    try {
        return await redisClient.hGet('driverSockets', driverId);
    } catch (error) {
        throw error;
    }
};
module.exports = {setDriverSocket, getDriverSocket};

