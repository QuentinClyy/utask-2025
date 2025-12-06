import { Router } from 'express'
import { UserController } from '../controllers/user.controller'
import { authenticated } from '../middlewares/authentication'

const router = Router()

router.get(
  '/',
    authenticated,
  (req, res, next) => new UserController(req, res).getUsers().catch(next)
  )

router.get(
  "/:id",
  authenticated,
  (req, res, next) => new UserController(req, res).getUserById().catch(next)
);

router.delete(
  "/:id",
  authenticated,
  (req, res, next) => new UserController(req, res).deleteUserById().catch(next)
);

export default router;