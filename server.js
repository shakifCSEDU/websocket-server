require('dotenv').config();
const {app,server,io} = require("./config/appConfig");
const notificationRouter = require("./routes/notificationRoutes");
const {setDriverSocket,getDriverSocket} = require("./services/driverService");

app.use('/api',notificationRouter);
const PORT = process.env.PORT || 7000;

io.on('connection', (socket) => {
    console.log('New Connection: ',socket.id);

    //Handle driver Login
    socket.on('driver-login', async (data) => {
        try{
            const {driverId} = data;
            await setDriverSocket(driverId,socket.id);
            socket.emit('login-success', {
                message:"Successfully logged in",
                driverId
            });
        }catch (error) {
            console.log(error);
            socket.emit('error', {
                message: 'Connection failed'
            });
        }
    });

    //Handle Disconnection
    socket.on('disconnect',async () => {

    });


})


server.listen(PORT, () => {
    console.log(`WebSocket server running on port ${PORT}`);
});