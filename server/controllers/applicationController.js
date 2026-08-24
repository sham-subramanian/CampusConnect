const Application = require("../models/Application");
const Job = require("../models/job");

const applyJob = async(req,res)=>{
    const jobId = req.params.id;
    const job = await Job.findById(jobId);
    if(!job) {
        return res.status(404).json({
            message:"Job not found"
        });
    }
    const existingApplication = await Application.findOne({
        user:req.user.id,
        job:jobId
    });
    if(existingApplication) {
        return res.status(400).json({
            message:"Already applied"
        });
    }
    const application = await Application.create({
        user:req.user.id,
        job:jobId
    });
    res.status(201).json({
        message:"Applied successfully"
    });
};

const getApplicants = async (req,res) =>{
    const jobId = req.params.jobId;
    const applications = await Application.find({
        job:jobId
    }).populate("user","name email");
    res.status(200).json({
        applications
    });
};

const getMyApplications = async (req,res) =>{
    const applications = await Application.find({
        user :req.user.id
    }).populate("job","title company location");
    res.status(200).json({applications});
};

module.exports = {
    applyJob,
    getApplicants,
    getMyApplications
}