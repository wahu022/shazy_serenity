import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

const SigninComponent = () => {
    // state variables
    let [email,updateemail]=useState("");
    let [password,updatepassword]=useState("");

    // loading variables
    let [Loading, setloading] =useState("");
    let [Success, setsuccess] =useState("");
    let [Error, seterror]=useState ("");

    // create variable for usenavigate
    let navigate=useNavigate()

    const handleSubmit =async(e)=>{
        // prevent default behavoiur
        e.preventDefault();
        // notify user
        seterror("");
        setsuccess("");
        setloading("Submitting data! Please wait....");
        // try to send data to server
        try {
            // create form data
            const user_data=new FormData();
            user_data.append("email",email);
            user_data.append("password",password);
            const response =await axios.post("https://shazy.alwaysdata.net/api/signin",user_data,

             );
           console.log(response);
          if (response.status===200){
            if(response.data.user){
                localStorage.setItem("user",response.data.user)
                setsuccess(response.data.message)
                navigate("/")
                
            }

          }

        } catch (error) {
           console.log(error) ;
           seterror(error.message);
           setloading("")
        }

    }
    return ( 
        <div className="row justify-content-center mt-4">
            <Navbar/>
            <div className="col-md-6 card shadow p-4">
             <h2>Sign In</h2>
             <h5 className="text-warning">{Loading}</h5>
             <h5 className="text-danger">{Error} </h5>
             <h5 className="text-success">{Success}</h5>
             <form onSubmit={handleSubmit}>
             
             <input type="email" 
             className="form-control my-3" 
              placeholder="Enter your email"
              onChange={(e)=>{updateemail(e.target.value)}}
              required
              value={email}
              /> <br/>
             <input type="password" 
             className="form-control my-3"
             placeholder="Enter your password"
             onChange={(e)=>{updatepassword(e.target.value)}}
             required
             value={password}
             /> <br/>
             <button className="btn btn-dark">Sign In</button>
             <br/>
             <Link to ="/signup">Don't have an account? sign up</Link>
             </form>
            </div>
          
        </div>
     );
}
 
export default SigninComponent ;



