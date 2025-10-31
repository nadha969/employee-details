import commonAPI from "./commonAPI";
import SERVER_URL from "./sever_url";

// add emp details
export const addEmployeeAPI=async(reqbody)=>{
return await commonAPI("POST",`${SERVER_URL}/add-employees`,reqbody)

}
// display all employees
export const getEmployeeAPI=async()=>{
    return await commonAPI("GET",`${SERVER_URL}/get-employees`,{})
}


// delete
export const deleteEmployeeAPI=async(id)=>{
    return await commonAPI("DELETE",`${SERVER_URL}/delete-employee/${id}`,{})
}

// edit
export const EditEmployeeAPI=async(id,reqbody)=>{
    return await commonAPI("PUT",`${SERVER_URL}/edit-employees/${id}`,reqbody)
}

