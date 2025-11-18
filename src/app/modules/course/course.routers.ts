import express, { type Request, type Response } from "express";

const router = express.Router();

router.get("/courseinfo", (req: Request, res: Response) => {
  res.send("Course routers Get course info from Course Router!");
});

export const courserouter = router;
