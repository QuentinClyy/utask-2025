import { Router } from 'express'
import { AuthController } from '../controllers/auth.controller'
import { authenticated } from '../middlewares/authentication'

const router = Router();

router.post(
  "/register",
  (req, res, next) => new AuthController(req, res).register().catch(next)
);

router.post(
  "/login",
  (req, res, next) => new AuthController(req, res).login().catch(next)
);

router.post(
  "/logout",
  authenticated,
  (req, res, next) => new AuthController(req, res).logout().catch(next)
);

export default router;
