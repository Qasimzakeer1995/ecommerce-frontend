import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const UpdateProduct = () => {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [company, setCompany] = useState("");
    const [error, setError] = useState(false);
    const param = useParams();
    const navigate = useNavigate();

    const updateProductForm = async () => {
        if (!name || !price || !category || !company) {
            setError(true);
            return;
        }
        let token = JSON.parse(localStorage.getItem('token'));

        let result = await fetch(`http://localhost:5000/product/${param.id}`,{
            method:'Put',
            body:JSON.stringify({name, price, category, company}),
            headers:{
                'Content-Type':"application/json",
                authorization:`Bearer ${token}`
            }

        });
        result = await result.json();
        navigate('/');
    };

     useEffect(()=>{
        getProductDetail();
    },[]);

    const getProductDetail = async ()=>{
        let token = JSON.parse(localStorage.getItem('token'));

        let result = await fetch(`http://localhost:5000/product/${param.id}`,{
            headers:{
                    authorization:`Bearer ${token}`
                }
        });
        result = await result.json();
        setName(result.name);
        setPrice(result.price);
        setCategory(result.category);
        setCompany(result.company);
  
    }

    return (
        <div className="update-product">
            <div className="holder">
                <h3>Update Product</h3>
                <input className="input-box" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter Product Name" name="name" />
                {error && !name && <span className="error-message">Enter valid Name</span>}
                
                <input className="input-box" type="text" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Enter Product Price" name="price" />
                {error && !price && <span className="error-message">Enter valid Price</span>}
                
                <input className="input-box" type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Enter Product Category" name="category" />
                {error && !category && <span className="error-message">Enter valid Category</span>}
                
                <input className="input-box" type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Enter Product Company" name="company" />
                {error && !company && <span className="error-message">Enter valid Company</span>}

                <button className="submit-btn" onClick={updateProductForm} type="button" name="submit">Submit</button>
            </div>
        </div>
    );
};

export default UpdateProduct;
