import axios from "axios";
import { useState} from "react";
export default function CreateJob() {
    const [title,setTitle] = useState("");
    const [company,setCompany] = useState("");
    const [location,setLocation] = useState("");
    const [description,setDescription] = useState("");
    const handleCreateJob = async (e)=>{
        e.preventDefault();
        if(!title||!company||!location||!description){
            alert("please enter all the feilds");
            return;
        }
        const token = localStorage.getItem("token");
        try{
            const response = await axios.post(
                "https://campusconnect-em8s.onrender.com/api/jobs/create",
                {
                    title,
                    company,
                    location,
                    description
                },{
                    headers : {
                        Authorization:`Bearer ${token}`
                    }
                }
            );
            alert("Job created successfully");
        }catch(err){
            console.log(err);
            alert("job was to failed to create");
        }
    }
    return(
        <>
        <div className="container">
            <div className="auth-card">
                <form onSubmit={handleCreateJob} className="createJob-card">
                    <h1>CreateJob</h1>
                    <input className="input-bar" type="text" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="enter the job title"/>
                    <input className="input-bar" type="text" value={company} onChange={(e)=>setCompany(e.target.value)} placeholder="enter the company name"/> 
                    <input className="input-bar" type="text" value={location} onChange={(e)=>setLocation(e.target.value)} placeholder="enter the location"/>
                    <input className="input-bar" type="text" value={description} onChange={(e)=>setDescription(e.target.value)}placeholder="enter the job description"/>
                    <button type="submit">CreateJob</button>
                </form>
            </div>
        </div>
            
        </>
    );
}