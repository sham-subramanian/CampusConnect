import axios from "axios";
import { useState , useEffect } from "react";
import "../styles/home.css";
export default function Home() {
    const [jobs,setJobs] = useState([]);
    useEffect(()=>{
        const fetchJobs = async() =>{
            try{
            const response = await axios.get(
                "https://campusconnect-em8s.onrender.com/api/jobs"
            );
            console.log(response.data);
            setJobs(response.data.jobs);
        }catch(err){
            console.log(err);
        }
        };
        fetchJobs();
    },[]);
    const applyJob = async (jobId) =>{
        const token = localStorage.getItem("token");
        try{
        const response = await axios.post(
            `https://campusconnect-em8s.onrender.com/api/applications/apply/${jobId}`,
            {},
            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
        );
        alert("applied successfully");
    }catch(err) {
        console.log(err.response);
        alert("application failed");
    }
    };
    return (
        <>
            <div className="home-container">
                {jobs.map((job)=>(
                    <div key={job._id} className="job-card">
                        <h2>{job.title}</h2>
                        <h4>{job.company}</h4>
                        <p>{job.description}</p>
                        <button onClick={()=>{applyJob(job._id)}}>
                            Applynow 
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}