import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const GETProducts = () => {

    let [products,setProducts] =useState([]);
    let [loading,setloading] =useState("");
    let [error,seterror] =useState("");

    let navigator =useNavigate();
    // base url for image location
    const img_url ="https://shazy.alwaysdata.net/static/images/"

    // function to fetch products from the server
    const getProducts =async()=>{
        seterror("")
        setloading("Fetching Products.Please wait...");

        try {
            const response= await axios.get("https://shazy.alwaysdata.net/api/get_products")
            console.log(response);
            if(response.status ===200){
                setloading("");
                setProducts(response.data);
            }

        } catch (error) {
           setloading("");
           seterror(error.message) ;
        }
    };

    useEffect(()=>{getProducts()},[])

    return (
        <div className="row">
            <Navbar/>
            <h3>Available Products</h3>
            <h5 className="text-warning">{loading}</h5>
            <h5 className="text-danger">{error}</h5>

            {/* /* map//loop over product array to access one at a time */ }

  {products.map((product)=>(
              <div className="col-md-3 justify-content-center mb-4">
                <div className ="card shadow card-margin">
                    <img src={img_url+product.product_image} alt=""className="product_img mt-4" />
                    <div className="card-body">
                        <h5 className="mt-2">{product.product_name}</h5>
                        <p className="text-muted">{product.product_description}</p>
                        <b className="text-warning">{product.product_cost}</b>
                        <br />

                        <button className="btn btn-dark"onClick={()=>{navigator("/makepayment",{state:{product}})}}>Purchase Now</button>
                    </div>
                </div>
            </div>
  ))}

        </div>
      );
}
 
export default GETProducts;
