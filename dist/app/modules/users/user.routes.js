import express, {} from "express";
const router = express.Router();
router.get("/getuser", (req, res) => {
    res.send("User routers Get user from USer Router!");
});
export const UserRoutes = router;
//# sourceMappingURL=user.routes.js.map