const express = require('express');
const router = express.Router();
const {notifyDrivers} = require('../controllers/notificationController');

router.post('/notify-drivers',notifyDrivers);
// router.post('/remove-ride-notification',removeRideNotification);

module.exports = router;