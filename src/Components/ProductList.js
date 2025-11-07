import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faEdit } from "@fortawesome/free-solid-svg-icons";

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 2; // Adjust the number of products per page

    useEffect(() => {
        getProducts();
    }, []);

    const getProducts = async () => {
        try {
            let token = JSON.parse(localStorage.getItem('token'));
            let result = await fetch("http://localhost:5000/list-product",{
                headers:{
                    authorization:`Bearer ${token}`
                }
            });
            
            result = await result.json();
            setProducts(result);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    // Calculate the index range for pagination
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

    // Handle page change
    const nextPage = () => {
        if (currentPage < Math.ceil(products.length / productsPerPage)) {
            setCurrentPage(currentPage + 1);
        }
    };

    const prevPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const deleteProduct = async (id) => {
        try {
            let token = JSON.parse(localStorage.getItem('token'));
            let result = await fetch(`http://localhost:5000/delete-product/${id}`,{
                headers:{
                    authorization:`Bearer ${token}`
                },
                method :'DELETE',
            });
            result = await result.json();
            if(result){
                alert("record deleted");
                getProducts();
            }
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    }
    
    const searchHandle = async (e) => {
        
        let key = e.target.value;
        if(key){
            let token = JSON.parse(localStorage.getItem('token'));
            let result = await fetch(`http://localhost:5000/search/${key}`,{
                headers:{
                    authorization:`Bearer ${token}`
                }
            });
            result = await result.json();
            if(result){
                setProducts(result);
            }
        }else{
            getProducts();
        }
        
    }

    console.log("products", products);

    return (
        <div>
            <h1>Product List</h1>
            <input type="text" className = "search-box" placeholder="Search Products" 
            onChange={searchHandle}
            />
            <table border="1">
                <thead>
                    <tr>
                        <th>S.NO</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Company</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {currentProducts.length > 0 ? (
                        currentProducts.map((item, index) => (
                            <tr key={index}>
                                <td>{indexOfFirstProduct + index + 1}</td>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>{item.category}</td>
                                <td>{item.company}</td>
                                <td><button onClick={()=>deleteProduct(item._id)}> <FontAwesomeIcon icon={faTrash} /> </button>
                                    <Link to={"/update/"+item._id} > <FontAwesomeIcon icon={faEdit} /></Link>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No products available</td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* Pagination Controls */}
            <div style={{ marginTop: "10px" }}>
                <button onClick={prevPage} disabled={currentPage === 1}>
                    Previous
                </button>
                <span style={{ margin: "0 10px" }}>Page {currentPage}</span>
                <button onClick={nextPage} disabled={currentPage >= Math.ceil(products.length / productsPerPage)}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default ProductList;
