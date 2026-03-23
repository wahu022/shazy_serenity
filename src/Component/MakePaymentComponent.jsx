import axios from "axios";
import { useState } from "react";
import { useLocation } from "react-router-dom";

const MakePayment = () => {
let [phone,setphone] =useState("")

let [loading,setloading] =useState("")
let [error,seterror] =useState("")
let [success,setsuccess] =useState("")

    const {product} =useLocation().state || {}

    const img_url ="https://shazy.alwaysdata.net/static/images/"
    console.log (product)
    const handleSubmit =async(e)=>{
        e.preventDefault();
        seterror("");
        setsuccess("");
        setloading("please...wait..");
        try {
           const data= new FormData()
           data.append("amount",product.product_cost) 
           data.append("phone",phone)

           const response =await axios.post("https://shazy.alwaysdata.net/api/mpesa_payment",data)
           console.log(response)
           if(response.status === 200){
            setloading("");
            setsuccess(response.data.message);
           }
        } catch (error) {
            setloading("")
            seterror(error.message)
        }

    }
    return ( 
        <div className="row justify-content-center mt-3">
            <h2>Lipa Na Mpesa</h2>
            <div className="col-md-3">
                <img src={img_url +product.product_image}className="rounded img-thumbnail" alt="" />
            </div>
            <div className="col-md-3">
                <h2 className="text-dark">{product.product_name}</h2>
                <h5 className="text-primary">{product.product_category}</h5>
                <p className="text-muted">{product.product_description}</p>
                <h3 className="text-warning">{product.product_cost}</h3>
                <hr />
                <h6 className="text-warning">{loading}</h6>
                <h6 className="text-danger">{error}</h6>
                <h6 className="text-success">{success}</h6>
                <form onSubmit={handleSubmit}>
                    <input type="text"
                    className="form-control"
                    readOnly
                    value={product.product_cost}
                    placeholder="Enter amount" />
                    <br />
                    <input type="tel" className="form-control"
                    onChange={(e)=>{setphone(e.target.value)}}
                    placeholder="Enter Mpesa Number 2547xxxxxx"/>
                    <button className="btn btn-dark">Pay Now</button>
                </form>
            </div>
        </div>
     );
}
 
export default MakePayment;