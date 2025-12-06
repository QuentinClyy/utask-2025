import { Router } from 'express'
import { authenticated } from '../middlewares/authentication'
import { MessageController } from '../controllers/message.controller'

const router = Router();

router.get(
  '/global',
  authenticated,
  (req, res, next) => new MessageController(req, res).getGlobalMessages().catch(next)
);

router.get(
  '/private/chats',
  authenticated,
  (req, res, next) => new MessageController(req, res).getPrivateChats().catch(next)
)

router.get(
  '/private/:userId',
  authenticated,
  (req, res, next) => new MessageController(req, res).getPrivateMessages().catch(next)
)

export default router