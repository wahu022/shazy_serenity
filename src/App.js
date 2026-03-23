import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import SigninComponent from './Component/SigninComponent';
import SignupComponent from './Component/SignupComponent';
import AddProductComponent from './Component/AddProductComponent';
import MakePaymentComponent from './Component/MakePaymentComponent';
import GetProductComponent from './Component/GetProductComponent';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"
import Navbar from './Component/Navbar';


function App() {
  return (
 
      <BrowserRouter>
      <div className='App'>
        
      <header className="App-header">
      <h1>Serenity Skincare</h1>
      </header>
     
    </div>
    <Routes>
      
      <Route path='/signin'element ={<SigninComponent/>}/>
      <Route path ="/signup"element ={<SignupComponent/>}/>
      <Route path="/addproduct"element ={<AddProductComponent/>}/>
      <Route path='/makepayment'element={<MakePaymentComponent/>}/>
      <Route path='/'element={<GetProductComponent/>}/>
      
    </Routes>
      </BrowserRouter>
  );
}

export default App;
