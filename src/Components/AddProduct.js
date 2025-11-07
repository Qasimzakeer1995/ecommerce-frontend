import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddProduct = ()=>{
    const [name,setName] = useState("");
    const [price,setPrice] = useState("");
    const [category,setCategory] = useState("");
    const [company,setCmpany] = useState("");

    const [error,setError] = useState(false);

    const navigate = useNavigate();

    const addProductForm =async ()=>{

        if(!name || !price || !category || !company){
            setError(true);
            return false;
        }
        const userId = JSON.parse(localStorage.getItem('user'))._id;
        let token = JSON.parse(localStorage.getItem('token'));
        let result = await fetch('http://localhost:5000/add-product',{
            method :'POST',
            body : JSON.stringify({name,price,category,company,userId}),
            headers:{
                'Content-Type' : 'application/json',
                authorization:`Bearer ${token}`
                
            },

        });

        result = await result.json();
        console.log(result);
        if(result.name){
        
            navigate('/add'); 
        }
    }
    return (
        <div className="add-product">
            <div className="holder">
                <h3>Add Product </h3>
                <input className="input-box" type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter Product Name" name="name" />
                {error && !name && <span className="error-message">Enter valid Name</span> }
                <input className="input-box" type="text" value={price} onChange={(e)=>setPrice(e.target.value)} placeholder="Enter Product Price" name="price" />
                {error && !price && <span className="error-message">Enter valid Price</span> }
                <input className="input-box" type="text" value={category} onChange={(e)=>setCategory(e.target.value)}placeholder="Enter Product Category" name="category" />
                {error && !category && <span className="error-message">Enter valid Category</span> }
                <input className="input-box" type="text" value={company} onChange={(e)=>setCmpany(e.target.value)} placeholder="Enter Product Company" name="company" />
                {error && !company &&  <span className="error-message">Enter valid Company</span> }

                <button className="submit-btn" onClick={addProductForm}  type="button" name="submit">Submit</button>
            </div>
        </div>
    );

}

export default AddProduct;