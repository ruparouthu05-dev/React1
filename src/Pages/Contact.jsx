import { useActionState, useState } from "react";
import { Login } from "../Features/Authentication/Login";
import { Signup } from "../Features/Authentication/Signup";

export const Contact = () =>{
    let [page,setPage] = useState(true)
/*
    let content;
    if(page){
        content = <Signup/>
    }
    else{
        content = <Login/>
    }
*/
    return(
        <>
        <center>
            <button className="btn btn-primary m-3 mt-5" onClick={() => setPage(true)}>Signup</button>
            <button className="btn btn-warning m-3 mt-5" onClick={() => setPage(false)}>Login</button>
        </center>
        {page ? <Signup/> : <Login/>}
        {/*content*/}
        </>
        
    )
}