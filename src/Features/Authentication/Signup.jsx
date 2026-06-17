import { useState } from "react"

export const Signup = () =>{
    let [name,setName] = useState("")
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("")
    let [mobile,setMobile] = useState("")

    let [nameError,setNameError] = useState("")
    let [emailError,setEmailError] = useState("")
    let [passwordError,setPasswordError]= useState("")
    let [mobileError,setMobileError] = useState("")

    let handleName = (e) =>{
        e.preventDefault()
        let isvalid = true
        if(name.length <=0){
            setNameError("Please enter valid username")
            isvalid = false
        }
        else{
            setNameError("")
        }
        if(email.length <=0){
            setEmailError("Please enter valid email")
            isvalid = false
        }
        else{
            setEmailError("")
        }
        if(password.length <=0){
            setPasswordError("Please enter valid password")
            isvalid = false
        }
        else{
            setPasswordError("")
        }
        if(mobile.length <=0){
            setMobileError("please enter valid mobile number")
            isvalid = false
        }
        else{
            setMobileError("")
        }
        if(isvalid){
            alert("Form submitted successfully")
        }
    }
    return(
        <>
        <div className="container mt-3">
            <div className="row">
                <h1 className="mb-3">Signup Form</h1>
                <form action="">
                    <div className="col-7">
                        <label htmlFor="">Username</label>
                        <input type="text" className="form-control" onChange={(e) => setName(e.target.value)}/>
                        <p className="text-danger">{nameError}</p>
                    </div>
                    <div className="col-7">
                        <label htmlFor="">Email</label>
                        <input type="email" className="form-control" onChange={(e) => setEmail(e.target.value)}/>
                        <p className="text-danger">{emailError}</p>
                    </div>
                    <div className="col-7">
                        <label htmlFor="">Password</label>
                        <input type="password" className="form-control" onChange={(e) => setPassword(e.target.value)}/>
                        <p className="text-danger">{passwordError}</p>
                    </div>
                    <div className="col-7">
                        <label htmlFor="">Mobile</label>
                        <input type="text" className="form-control" onChange={(e) => setMobile(e.target.value)}/>
                        <p className="text-danger">{mobileError}</p>
                    </div>
                    <div className="col-7">
                        <button className="btn btn-success mt-3" onClick={handleName}>submit</button>
                    </div>
                </form>
            </div>
        </div>
        <div className="card w-50 border-primary border border-4 p-5 m-5">
            <h4>username: {name}</h4>
            <h4>email: {email}</h4>
            <h4>password: {password}</h4>
            <h4>mobile: {mobile}</h4>
        </div>
        </>
    )
}