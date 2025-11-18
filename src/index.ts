import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import dotenv from "dotenv";
import { UserRoutes } from "./app/modules/users/user.routes.js";
import { courserouter } from "./app/modules/course/course.routers.js";
const app: Application = express();

// middleware
app.use(express.json());
app.use(cors());
dotenv.config();
// conuction from "./app/modules/users/user.routes.js";
app.use("/api", UserRoutes);
app.use("/api/course", courserouter);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

export default app;
