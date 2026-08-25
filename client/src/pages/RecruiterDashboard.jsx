import axios from "axios";
import { useState,useEffect } from "react";
import EditJob from "./EditJob";
import { Link, useNavigate } from "react-router-dom";
import "../styles/dashboard.css";
export default function RecruiterDashboard(){
    const navigate = useNavigate();
    const [jobs,setJobs] = useState([]);
    const [applicants,setApplicants] = useState([]);
    useEffect(()=>{
            const fetchMyJobs = async()=>{
                try{
                const token = localStorage.getItem("token");
                const response = await axios.get(
                    "https://campusconnect-sm8s.onrender.com/api/jobs/my-jobs",
                    {
                        headers:{
                            Authorization:`Bearer ${token}`
                        }
                    }
                );
                setJobs(response.data.jobs);
                }catch(err) {
                    console.log(err);
                    alert("failed to load data");
                }
            }
            fetchMyJobs();
    },[]);
    const viewApplicants = async (jobId)=>{
            const token = localStorage.getItem("token");
            try{
                const response = await axios.get(
                    `https://campusconnect-sm8s.onrender.com/api/applications/job/${jobId}`,
                    {
                        headers:{
                            Authorization:`Bearer ${token}`
                        }
                    }
                );
                setApplicants(response.data.applications);
            }catch(err){
                console.log(err);
                alert("faild to load");
            }
    }
    const deleteJob = async (jobId)=>{
        const token = localStorage.getItem("token");
        try{
            const response = await axios.delete(
                `https://campusconnect-sm8s.onrender.com/api/jobs/${jobId}`,
                {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
            );
            setJobs(
                jobs.filter((job)=>
                    job._id !==jobId)
            );
        }catch(err) {
            console.log(err);
            alert("failed to delete job");
        }
    }
    return(
        <>
            <div className="dashboard-div">
                {
                    jobs.map((job)=>(
                        <div key={job._id} className="applicants-card">
                            <div className="job-info">
                                <h4>{job.title}</h4>
                                <h4>{job.company}</h4>
                                <h4>{job.location}</h4>
                            </div>
                            <div className="edit-job">
                                <button onClick={()=>viewApplicants(job._id)}>View Applicants</button>
                                <button onClick={()=>deleteJob(job._id)}>DeleteJob</button>
                                <button onClick={()=>navigate(`/EditJob/${job._id}`)}>EditJob</button>
                            </div>
                        </div>
                    ))
                }
            </div>
            {
                applicants.map((applicant)=>(
                    <div key={applicant._id}>
                        <h3>{applicant.user.name}</h3>
                        <h3>{applicant.user.email}</h3>
                    </div>
                ))
            }
            
        </>
    );
}