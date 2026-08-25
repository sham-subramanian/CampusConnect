import axios from "axios";
import { useState } from "react";
import { Navigate, useNavigate , Link} from "react-router-dom";
import "../styles/auth.css";
export default function Login(){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [loading,setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e)=>{
        e.preventDefault();
        if (!email || !password) {
            alert("please fill all the fields");
            return;
        }
        setLoading(true);
        try{
        const response = await axios.post(
            "https://campusconnect-sm8s.onrender.com/api/auth/login",
            {
                email,
                password
            }
        );
        localStorage.setItem("token",response.data.token);
        localStorage.setItem("role",response.data.role);
        console.log(response.data.role);
        alert("login successful!");
        localStorage.setItem("user",JSON.stringify(response.data.user));
        navigate("/");

    }catch(err) {
        alert("login failed");
        console.log(err.response);
        console.log(err);
    }finally{
        setLoading(false);
    }
    }
    return (
        <>
            <div className="container">
                <div className="auth-card">
                    <form onSubmit={handleLogin} className="login-form">
                        <h1>CampusConnect</h1>
                        <input className="input-bar" type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder="enter your email"/>
                        <input className="input-bar" type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder="enter your password"/>
                        <button type="submit">Login</button>
                        <p>Don't have account?
                            <Link to="/Register">register</Link>
                        </p>
                    </form>
                </div>
            </div>
        </>
    );
}