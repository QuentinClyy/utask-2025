import { Request, Response } from 'express'
import Message from '../schemas/message.schema'
import { errorResponse } from '../entities/error.entity'

export class MessageController {
  private req: Request;
  private res: Response;

  constructor(req: Request, res: Response) {
    this.req = req;
    this.res = res;
  }

  async getGlobalMessages() {
    try {
      const messages = await Message.find({ receiver: null }).sort({ createdAt: 1 });
      const limit: number = Number(this.req.query.limit);

      this.res.json(messages.slice(0, limit));
    } catch (err) {
      console.error(err);
      this.res.status(500).json(errorResponse)
    }
  }

  async getPrivateMessages() {
    try {
      const reqUserId = this.req.user.id
      const chatUserId = this.req.params.userId
      const messages = await Message.find({
        $or: [
          { 'sender.id': reqUserId, 'receiver.id': chatUserId },
          { 'sender.id': chatUserId, 'receiver.id': reqUserId },
        ]
      }).sort({ createdAt: 1 })

      return this.res.json(messages)
    } catch (err) {
      console.error(err);
      this.res.status(500).json(errorResponse)
    }
  }

  async getPrivateChats() {
    try {
      const reqUserId = this.req.user.id

      const chats = await Message.aggregate([
        {
          $match: {
            $and: [{
              $or: [
                { "sender.id": reqUserId },
                { "receiver.id": reqUserId }
              ]
            },
            {
             "receiver": { "$ne": null }
            }]
          }
        },

        {
          $addFields: {
            chatUser: {
              $cond: [
                { $eq: ["$sender.id", reqUserId] },
                "$receiver",
                "$sender"
              ]
            }
          }
        },

        {
          $group: {
            _id: "$chatUser.id",
            chatUser: { $first: "$chatUser" },
            lastMessage: { $last: "$message" },
            lastMessageAt: { $last: "$createdAt" },
            count: {
              $sum: {
                $eq: ["$receiver.id", reqUserId]
              }
            }
          }
        },

        { $sort: { lastMessageAt: -1 } }
      ]);
      return this.res.json(chats)
    } catch (err) {
      console.error(err);
      this.res.status(500).json(errorResponse)
    }
  }
}