import dotenv from "dotenv";
import app from "./app";
import * as http from "node:http"
import { Server } from 'socket.io'
import { Socket } from 'socket.io'
import Message from './schemas/message.schema'
import User, { IUser } from './schemas/user.schema'
dotenv.config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: "*",
  }
});

io.on("connection", (socket: Socket) => {
  console.log("User connected:", socket.id);

  socket.on("message", async (data) => {
    let receiver = null

    if (data.receiver) {
      const receiverUser: IUser | null = await User.findById(data.receiver);

      if (receiverUser) {
        receiver = {
          id: data.receiver,
          username: receiverUser.username,
          email: receiverUser.email,
        }
      } else {
        console.warn(`Receiver user not found for ID: ${data.receiver}`);
        return;
      }
    }

    const saved = await Message.create({
      message: data.message,
      sender: data.sender,
      receiver,
    });

    io.emit("message", {
      message: saved.message,
      sender: saved.sender,
      receiver,
      createdAt: Date.now()
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});