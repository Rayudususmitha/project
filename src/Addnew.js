import { useState } from 'react';
import axios from 'axios';

function Addnew(){
  

   let [name,setname]=useState("");
  let [phone,setphone]=useState("");
  let [purpose,setpurpose]=useState("");
  let [whomtomeet,setwhomtomeet]=useState("");
  let [entrytime,setentrytime]=useState("");
  let [existtime,setexisttime]=useState("");
  let [status,setstatus]=useState("IN");
  let [visitortype,setvisitortype]=useState("");
  let[result,setResult]=useState("");

  async function handle(){
    try{
    let response= await axios.post(`http://localhost:8080/Visitor/save`,{
      name:name,
      phone:phone,
      purpose:purpose,
      whomtomeet:whomtomeet,
      entrytime:entrytime,
      existtime:existtime,
      status:status,
      visitortype:visitortype

    });
     alert("Visitor saved successfully");
     setResult=(response.data);
     setname("");
    setphone("");
    setpurpose("");
    setwhomtomeet("");
    setentrytime("");
    setexisttime("");
    setstatus("IN");
    setvisitortype("");

  } catch (err) {
    console.error(err);
    alert("Error saving visitor");
  }

      
    
  }
  function resetForm() {
    setname("");
    setphone("");
    setpurpose("");
    setwhomtomeet("");
    setentrytime("");
    setexisttime("");
    setstatus("IN");
    setvisitortype("");
  }





  return (
    <>
    <div className='page'>
     <div className='form-card'>
         <h2 className="title">Add New Visitor</h2>
      <div className='form-grid'>
      <div>
      <label htmlFor='name'>Name</label><br/>
      <input type="text" placeholder='Enter Your Name' value={name} onChange={(e)=>setname(e.target.value)} ></input><br/><br/>
      <label htmlFor='phone'>PhoneNumber</label><br/>
      <input type="phone" placeholder='+91' value={phone} onChange={(e)=>setphone(e.target.value)}></input><br/><br/>
      <label htmlFor='purpose'>Purpose of Visit</label><br/>
      <textarea placeholder='Enter the Purpose of visit' rows="4" cols="40" value={purpose} onChange={(e)=>setpurpose(e.target.value)}></textarea><br/><br/>
      <label >Whomtomeet</label><br/>
      <select value={whomtomeet} onChange={(e)=>setwhomtomeet(e.target.value)}>
    
        <option value="Manager">Manager</option>
        <option value="Team Lead">Team Lead</option>
        <option value="CEO">CEO</option>
        <option value="HR">HR</option>
      </select><br/><br/>
      </div>
      <div>
      <label>Status</label><br/>
      <select value={status} onChange={(e)=>setstatus(e.target.value)}>
        <option value="IN">IN</option>
        <option value="OUT">OUT</option>
      </select><br/><br/>
      
      <label>Enter the EntryTime</label><br/>
      <input type="datetime-local" value={entrytime} onChange={(e)=>setentrytime(e.target.value)}></input><br/><br/>
      <label>Enter the ExistTime</label><br/>
      <input type="datetime-local" value={existtime} onChange={(e)=>setexisttime(e.target.value)}></input><br/><br/><br/>
      
      <label htmlFor='visitortype'>visitortype</label><br/><br/>
      <select value={visitortype} onChange={(e)=>setvisitortype(e.target.value)}>
        <option value="Client">Client</option>
        <option value="interview">interview</option>
        <option value="others">others</option>
      </select><br/><br/>
      
      
      </div>
      
      <button className='btn' type='button' onClick={handle}>submit</button>
      <button className='btn' type='reset' onClick={resetForm}>Cancel</button>
    
      </div>
      </div>

    </div>
    </>
  );
}


export default Addnew;