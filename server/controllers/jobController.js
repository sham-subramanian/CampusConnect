const Job = require("../models/job");
const createJob = async(req,res) =>{
    const {
        title,
        company,
        location,
        description
    } = req.body;
    
    if(
        !title || !company || !location || !description
    ) {
        return res.status(400).json({
            message:"please fill the fields"
        });
    };
    const job = await Job.create({
        title,
        company,
        location,
        description,
        createdBy:req.user.id
    });
    res.status(201).json({
        message:"job created successfully",
        job
    });
};

const getAllJobs = async(req,res)=>{
    const jobs = await Job.find();
    res.status(200).json({
        jobs
    });
};

const getSingleJob = async(req,res)=>{
    const job = await Job.findById(
        req.params.id
    );
    if(!job) {
        return res.status(404).json({
            message:"job not found"
        });
    }
    res.status(200).json(job);
};

const updateJob = async (req,res) =>{
    const jobId = req.params.id;
    const {title,company,location,description} = req.body;
    const job = await Job.findById(jobId);
    if(!job) {
        return res.status(404).json({
            message:"job is not jound"
        });
    }
    if(job.createdBy.toString()!==req.user.id) {
        return res.status(403).json({
            message:"you are not an authorized to update this job"
        })
    }
    const updatedJob = await Job.findByIdAndUpdate(
        jobId,
        {
            title,
            company,
            location,
            description
        },
        {
            new:true
        }
    );
    res.status(200).json({
        message:"job updated successfully",
        updatedJob
    });
};

const deleteJob = async(req,res)=>{
    const jobId = req.params.id;
    const job = await Job.findById(jobId);
    if(!job) {
        return res.status(404).json({
            message:"Job not jound"
        });
    }
    if(job.createdBy.toString() !== req.user.id) {
        return res.status(403).json({
            message:"you are not authorized to delete this job"
        });
    }
    const deletedJob =  await Job.findByIdAndDelete(jobId);
    res.status(200).json({
        message:"Job deleted successfully"
    });
};

const getMyJobs = async (req,res)=>{
    const jobs = await Job.find({
        createdBy:req.user.id
    }
    );
    res.status(200).json({
        jobs
    });
};


module.exports = {
    createJob,
    getAllJobs,
    getSingleJob,
    updateJob,
    deleteJob,
    getMyJobs
};