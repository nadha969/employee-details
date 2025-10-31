import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { addEmployeeAPI } from '../Sevices/allAPI';



function Add() {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  // 
  const [empDetails,setEmpDetails]=useState({name:"",email:"",salary:""})
  console.log(empDetails);

  const handleUpload=async()=>{
    const{name,email,salary}=empDetails
    if(name&&email&&salary){
      try{
        const result=await addEmployeeAPI({name,email,salary})
        console.log(result);
        if(result.status==200){
          alert("Employee Details Added successfully")
          handleClose()
          
        }
        
      }
      catch(err){
        console.log(err);
        
      }
    }
    else{
          alert('Please fill the field completly')
        }
        
  }
  

  return (
    <>

    <button className='btn btn-warning fw-bold' onClick={handleShow}>Add Employee Details</button>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Employee Details!!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <input onChange={(e)=>setEmpDetails({...empDetails,name:e.target.value})} type="text" placeholder='Enter the Name' className='form-control mt-2'  />
          <input onChange={(e)=>setEmpDetails({...empDetails,email:e.target.value})} type="text" placeholder='Enter the email' className='form-control mt-2'  />
            <input onChange={(e)=>setEmpDetails({...empDetails,salary:e.target.value})} type="number" placeholder='Enter the salary' className='form-control mt-2'  />


        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpload}>
            Upload
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default Add
