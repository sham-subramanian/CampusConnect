const express = require("express");
const router = express.Router();
const { createJob , getAllJobs , getSingleJob,updateJob,deleteJob,getMyJobs} = require("../controllers/jobController");
const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
router.post("/create",
    protect,
    authorize("recruiter"),
    createJob
);
router.get("/",
    getAllJobs
);

router.get(
    "/my-jobs",
    protect,
    authorize("recruiter"),
    getMyJobs
);

router.get(
    "/:id",
    getSingleJob
);

router.put(
    "/:id",
    protect,
    authorize("recruiter"),
    updateJob
);

router.delete(
    "/:id",
    protect,
    authorize("recruiter"),
    deleteJob
);

module.exports = router;