import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ()=>{
    const navigate = useNavigate();
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    useEffect(()=>{
            const auth = localStorage.getItem('user');
            if(auth){
                navigate('/');
            }
    });

    const loginForm =async ()=>{
        console.warn(email,password);
        let result = await fetch('http://localhost:5000/login',{
            method :'POST',
            body : JSON.stringify({email,password}),
            headers:{
                'Content-Type' : 'application/json'
            },

        });

        result = await result.json();
        console.log(result);
        if(result.auth){
            localStorage.setItem('user', JSON.stringify(result.user));
            localStorage.setItem('token', JSON.stringify(result.auth));
            navigate('/'); 
        }else{
            navigate('/signup'); 
        }
    }
   

    return (
        <div className="signup">
            <div className="holder">
                <h3>Login </h3>
                <input className="input-box" type="text" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter Email" name="email" />
                <input className="input-box" type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter Password" name="password" />

                <button className="submit-btn" onClick={loginForm}  type="button" name="submit">Submit</button>
            </div>
        </div>
    );
}

export default Login;