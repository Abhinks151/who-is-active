import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';
import connection from './config/DBconnection.js';
import User from './models/user.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server);
connection();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', async (socket) => {
  console.log(`New user connected: ${socket.id}`);


  const users = await User.find();
  io.emit('message', users);
  setInterval(async () => {
    const users = await User.find();
    io.emit('message', users);
  }, 1000 * 60);

  socket.on('newUserName', async (name) => {
    try {

      const today = new Date();
      let user = await User.findOne({ name });
      if (user) {
        user.lastSeen = today;
        user.isActive = true;
        user.socketId = socket.id;
      } else {
        user = new User({
          name,
          lastSeen: today,
          isActive: true,
          socketId: socket.id
        });
      }
      await user.save();
      io.emit("updation", user);
    } catch (error) {
      console.error(error);
    }
  });

  socket.on('disconnect', async () => {
    console.log(`User disconnected: ${socket.id}`);
    try {
      const today = new Date();
      const user = await User.findOne({ socketId: socket.id });
      if (user) {
        user.lastSeen = today;
        user.isActive = false;
        await user.save();
        io.emit('updation', user);
      }
    } catch (error) {
      console.error(error);
    }
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

