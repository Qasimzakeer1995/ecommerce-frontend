import React,{ useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

const Signup = () => {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    useEffect(()=>{
        const auth = localStorage.getItem('user');
        if(auth){
            navigate('/');
        }
    });

    const printData =async ()=>{
        console.warn(name,email,password);
        var resp = '';
        let result = await fetch('http://localhost:5000/register',{
            method :'POST',
            body : JSON.stringify({name,email,password}),
            headers:{
                'Content-Type' : 'application/json'
            },

        });

        resp = await result.json();
        console.log(resp);
        if(resp){
            localStorage.setItem('user', JSON.stringify(resp.result));
            localStorage.setItem('token', JSON.stringify(resp.auth));
            navigate('/'); 
        }
    }
    return (
        <div className="signup">
            <div className="holder">
                <h3> sign up page </h3>
                <input className="input-box" type="text" id="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter Name" name="name" />
                <input className="input-box" type="text" id="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Enter Email" name="email" />
                <input className="input-box" type="password" id="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Enter Password" name="password" />

                <button className="submit-btn" onClick={printData} type="button" name="submit">Submit</button>
            </div>
        </div>
    );
};

export default Signup;