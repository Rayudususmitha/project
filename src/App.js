import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Addnew from './Addnew';
import Dashboard from './Dashboard';
import VisitorList from './Visitorslist';


function Home() {
  
  let navigate=useNavigate();

  let GetConstant=()=>{
    navigate("/dashboard");
  }
  



  return (
    

    <>
  

    
    <div className='Home'>
     <h1>VS SOLUTIONS</h1>
     <button onClick={GetConstant}>Get Started</button>

    </div>
    </>
  );
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />           
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/addnew" element={<Addnew />} />
      <Route path="/list" element={<VisitorList />} />
    </Routes>
  );
}

export default App;
