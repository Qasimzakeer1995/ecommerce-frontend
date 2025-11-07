import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Nav = () => {
    const auth = localStorage.getItem('user');
    const navigate = useNavigate();
    const logout = ()=>{
        localStorage.clear();
        navigate('/signup');
    }
    return (
        <div className="nav">
         {auth ?(
            <ul>
                <li>
                    <Link to="/">Products</Link>
                </li>
                <li>
                    <Link to="/add" className="active">Add Products</Link>
                </li>
                <li>
                    <Link to="/update/:id">Update Products</Link>
                </li>
                <li>
                    <Link to="/edit">Edit Products</Link>
                </li>
                <li>
                    <Link to="/profile">Profile</Link>
                </li>
                <li>
                <Link onClick={logout} to="/signup"> Logout </Link>
                </li>
                    
            </ul>
            ):(
                <ul>
                        <li>  
                            <Link to="/signup">Signup</Link>
                        </li>
                        <li>    
                            <Link to="/login">Login</Link>
                        </li>
                </ul>
            )}

        </div>
    );
};

export default Nav;
