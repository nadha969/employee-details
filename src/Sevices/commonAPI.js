import axios from "axios";

const commonAPI =async(httpMethods,url,reqBody)=>{
   
    const reqConfig={
        method:httpMethods,
        url,
        data:reqBody
    }
    return await axios(reqConfig).then(res=>{
       
        return res
    }).catch(err=>{
        return err
    })
}
export default commonAPI