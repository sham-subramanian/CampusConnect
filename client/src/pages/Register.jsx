import axios from "axios";
import { useState } from "react";
import { Link,Navigate, useNavigate } from "react-router-dom";
import "../styles/auth.css";
export default function Register() {
    const [email,setEmail] = useState("");
    const [name,setName] = useState("");
    const [password,setPassword] = useState("");
    const [role,setRole] = useState("student");
    const [loading,setLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegister = async (e)=> {
        e.preventDefault();
        if (!name || !email || !password) {
            alert("please enter all the feilds");
            return;
        }
        setLoading(true);
        try {
            const response = await axios.post(
                "https://campusconnect-sm8s.onrender.com/api/auth/register",
                {
                    name,
                    email,
                    password,
                    role
                }
            );
            alert("register successfully");
            navigate("/login");
        }catch(err){
            alert("register failed");
            console.log(err.response);
        }finally{
            setLoading(false);
        }
    }
    return (
        <>
            <div className="container">
                <div className="auth-card">
                    <form onSubmit={handleRegister} className="form">
                        <h1>Create account</h1>
                        <p>Already have an account?
                            <Link to="/login"> Login</Link>
                        </p>
                            <input className="input-bar" type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter your name"/>
                            <input className="input-bar" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter your email"/>
                            <input className="input-bar" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter your password"/>
                            <select value={role} onChange={(e)=>setRole(e.target.value)}>
                                <option value="student">student</option>
                                <option value="recruiter">recruiter</option>
                            </select>
                            <button type="submit">Register</button>
                    </form>
                </div>
            </div>
        </>
    );
}