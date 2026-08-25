import axios from "axios";
import { useEffect, useState} from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
export default function EditJob(){
    const { id } = useParams();
    const navigate = useNavigate();
    const [title,setTitle] = useState("");
    const [company,setCompany] = useState("");
    const [location,setLocation] = useState("");
    const [description,setDescription] = useState("");
    useEffect(()=>{
        const fetchjob =async ()=>{
        try{
            const response = await axios.get(
                `https://campusconnect-sm8s.onrender.com/api/jobs/${id}`
            );
            setTitle(response.data.title);
            setCompany(response.data.company);
            setLocation(response.data.location);
            setDescription(response.data.description);
        }catch(err){
            console.log(err);
        }
        }
        fetchjob();
    },[id]);
    const handleEditJob = async (e)=>{
        e.preventDefault();
        if(!title||!company||!location||!description){
            alert("please enter all the feilds");
            return;
        }
        const token = localStorage.getItem("token");
        try{
            const response = await axios.put(
                `https://campusconnect-sm8s.onrender.com/api/jobs/${id}`,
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
            alert("Job Edited successfully");
            navigate("/RecruiterDashboard");
        }catch(err){
            console.log(err);
            alert("job was to failed to create");
        }
    }
    return(
        <>
        <div className="container">
            <div className="auth-card">
                <form onSubmit={handleEditJob} className="editJob-card">
                    <h1>Edit Job</h1>
                    <input className="input-bar" type="text" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="enter the job title"/>
                    <input className="input-bar" type="text" value={company} onChange={(e)=>setCompany(e.target.value)} placeholder="enter the company name"/> 
                    <input className="input-bar" type="text" value={location} onChange={(e)=>setLocation(e.target.value)} placeholder="enter the location"/>
                    <input className="input-bar" type="text" value={description} onChange={(e)=>setDescription(e.target.value)}placeholder="enter the job description"/>
                    <button type="submit">editJob</button>
                </form>
            </div>
        </div>
        </>
    );
}