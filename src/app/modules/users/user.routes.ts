import express, { type Request, type Response } from "express";
const router = express.Router();

router.get("/getuser", (req: Request, res: Response) => {
  res.send("User routers Get user from USer Router!");
});

export const UserRoutes = router;
