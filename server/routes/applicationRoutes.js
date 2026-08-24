const express = require("express");
const router = express.Router();
const {applyJob,getApplicants,getMyApplications} = require("../controllers/applicationController");
const protect = require("../middleware/authMiddleware")
const authorize = require("../middleware/roleMiddleware");
router.get("/test",(req,res)=>{
    res.send("application routes are working");
});
router.post(
    "/apply/:id",
    protect,
    authorize("student"),
    applyJob
);

router.get(
    "/job/:jobId",
    protect,
    authorize("recruiter"),
    getApplicants
);

router.get(
    "/my",
    protect,
    authorize("student"),
    getMyApplications
);
module.exports = router;