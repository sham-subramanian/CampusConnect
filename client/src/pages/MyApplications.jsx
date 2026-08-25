import axios from "axios";
import { useState , useEffect } from "react";
export default function MyApplications() {
    const [applications,setApplications] = useState([]);
    useEffect(()=>{
        const fetchApplications = async()=>{
            try{
                const token = localStorage.getItem("token");
                const response = await axios.get(
                    "https://campusconnect-sm8s.onrender.com/api/applications/my",
                    {
                        headers:{
                            Authorization:`Bearer ${token}`
                        }
                    }
                );
                setApplications(response.data.applications);
            }catch(err) {
                console.log(err);
                alert("failed to fetch the applications data");
            }
        };
        fetchApplications();
    },[]);
    return(
        <>
            <div className="dashboard-div">
                {
                    applications.map((application)=>(
                        <div key={application._id} className="applicants-card">
                            <div className="job-info">
                                <h4>{application.job?.title || "job no longer Available"}</h4>
                                <h4>{application.job?.company || "N/A"}</h4>
                                <h4>{application.job?.location || "N/A"}</h4>
                            </div>
                        </div>
                    ))
                }
            </div>
        </>
    );
}