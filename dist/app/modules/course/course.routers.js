import express, {} from "express";
const router = express.Router();
router.get("/courseinfo", (req, res) => {
    res.send("Course routers Get course info from Course Router!");
});
export const courserouter = router;
//# sourceMappingURL=course.routers.js.map