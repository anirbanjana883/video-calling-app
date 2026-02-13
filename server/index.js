import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const PORT = 5000;

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// In-memory user database for rooms
const roomUsers = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join room event
  socket.on("join-room", ({ roomId, email }) => {
    socket.join(roomId); // Important: actually join the room

    if (!roomUsers[roomId]) {
      roomUsers[roomId] = [];
    }

    roomUsers[roomId].push({
      socketId: socket.id,
      email,
    });

    console.log(`${email} joined room: ${roomId}`);

    // Send existing users in the room to the new user
    const otherUsers = roomUsers[roomId].filter(
      (user) => user.socketId !== socket.id,
    );
    socket.emit("all-users", otherUsers);

    // Notify other users in the room about the new user
    socket.to(roomId).emit("user-joined", {
      socketId: socket.id,
      email,
    });
  });

  // WebRTC offer
  socket.on("offer", ({ target, sdp }) => {
    io.to(target).emit("offer", {
      from: socket.id,
      sdp,
    });
  });

  // WebRTC answer
  socket.on("answer", ({ target, sdp }) => {
    io.to(target).emit("answer", {
      from: socket.id,
      sdp,
    });
  });

  // ICE candidate
  socket.on("ice-candidate", ({ target, candidate }) => {
    io.to(target).emit("ice-candidate", {
      from: socket.id,
      candidate,
    });
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);

    for (const roomId in roomUsers) {
      roomUsers[roomId] = roomUsers[roomId].filter(
        (user) => user.socketId !== socket.id,
      );

      // Notify remaining users in the room
      socket.to(roomId).emit("user-left", socket.id);

      // Clean up empty rooms
      if (roomUsers[roomId].length === 0) {
        delete roomUsers[roomId];
      }
    }
  });
});

// Start server
server.listen(PORT, () => {
  console.log(` Server is running on ${PORT}`);
});
