const socketIo = require("socket.io");
const express = require("express");
const http = require("http");
const cors = require('cors');

const app = express();
const server = http.createServer(app);


const io = socketIo(server, {
    cors: {
        origin: "*",
        method: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

module.exports = {
    app,
    server,
    io
}