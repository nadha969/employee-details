import React, { useEffect, useState } from 'react'
import { Card, ListGroup } from 'react-bootstrap'
import { deleteEmployeeAPI, getEmployeeAPI } from '../Sevices/allAPI'






function ViewCard() {
  


 

  // delete employee
  
  return (
    <>
    <div className='container mt-5'>
        <h3>View Employee By id</h3>
        {
          viewEmployee ?
           <Card style={{ width: '18rem' }}>
   
          <ListGroup variant="flush">
        <ListGroup.Item>Name:<span>{viewEmployee.name} </span></ListGroup.Item>
        <ListGroup.Item>Email:<span>{viewEmployee.email}</span></ListGroup.Item>
        <ListGroup.Item>Salary:<span>{viewEmployee.salary}</span></ListGroup.Item>
      </ListGroup>
      <div className='justify-content-between'>
        <button className='btn text-info'><i class="fa-solid fa-pen-to-square"></i></button>
        <button className='btn text-danger' onClick={deleteEmployee}><i class="fa-solid fa-trash"></i></button>
      </div>
     
    </Card> :
    <div>no employees</div>
        }
    </div>
    </>
  )
}

export default ViewCard
