
import axios from "axios";
import { useState } from "react"
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const SignupComponent = () => {
    let[username,updateusername]=useState("");
    let[email,updateemail]=useState("");
    let[phone,updatephone]=useState("");
    let[password,updatepassword]=useState("");

    // loading state variables
    let [loading, updateloading]=useState("")
    let[success,updatesuccess]= useState("")
    let[error,updateerror]=useState("")


    // function to submit data
    let handleSubmit = async(e)=>{
        // prevent form from reloading
        e.preventDefault();

        // alert user loading
        updateerror("");
        updatesuccess("");
        updateloading("submitting Data.Please wait...");

        // confirm user data
        console.log(username,email,phone,password);

        // try send data to the server

       try {
            const user_data = new FormData();
            user_data.append("username",username);
            user_data.append("email",email);
            user_data.append("phone",phone);
            user_data.append("password",password);
            // use axios to send data to server
            const response = await axios.post("https://shazy.alwaysdata.net/api/signup",user_data);
            console.log(response);
            if(response.status ===200){
                updatesuccess(response.data.message);
                updateloading("");
                 updateusername("")
                 updateemail("")
                 updatephone("")
                 updatepassword("")
            }
       } catch (error) {
        console.log(error);
        updateloading("");
        updateerror(error.message);
       }

        };


    return ( 
        <div className="row justify-content-center mt-4">
            <Navbar/>
            <div className="col-md-6 card shadow p-4">
                <h2>Sign Up</h2>
                
                <h5 className="text-warning">{loading}</h5>
                <h5 className="text-danger">{error}</h5>
                <h5 className="text-success">{success}</h5>
                <form onSubmit={handleSubmit} >
                 
                 
                 <input type="text"
                  className="form-control my-3" 
                  placeholder="Enter username"
                   onChange={(e)=>{updateusername(e.target.value)}}required 
                   value={username}
                   />
                 <input type="email"
                  className="form-control my-3"
                  placeholder="Enter Email"
                  onChange={(e)=>{updateemail(e.target.value)}}required 
                  value={email}
                  />
                 <input type="tel"
                  className="form-control my-3"
                  placeholder="Enter phone" 
                  onChange={(e)=>{updatephone(e.target.value)}} required
                   value={phone}
                   />
                 <input type="password"
                  className="form-control my-3"
                  placeholder="Enter password"
                  onChange={(e)=>{updatepassword(e.target.value)}}required 
                  value={password}
                  />
                 <button className="btn btn-success my-3">signup</button>
                </form>
            </div>
        </div>
     );
}
 
export default SignupComponent;
