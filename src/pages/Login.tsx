import { useState } from "react";
import { registerUser } from "../services/auth-service";
import { useNavigate } from "react-router-dom";

function AuthForm() {
    const [isLogin, setIsLogin]= useState(true)
    const [email, setEmail]= useState('')
    const [password, setPassword]= useState('')
    const navigate= useNavigate();
    
    const handleSubmit= async (e: React.SyntheticEvent)=>{
        e.preventDefault();
        
        if(!email || !password){
            alert('All fields are required!')
            return;
        }
        try{
          const data= await registerUser(isLogin?"login":"register",{email,password});
          console.log(data)
          localStorage.setItem("access_token",data.access_token)
          navigate("/dashboard")
        }
        catch(error){
          console.error(error)
        }
        

      }
  return (
    <div>
      <h2>{isLogin?'Login':'Register'}</h2>
      <form onSubmit={handleSubmit}>
        <input type='email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input type='password'value={password} onChange={(e)=>setPassword(e.target.value)}/>
        <button type='submit'>{isLogin?"login":"register"}</button>
        <button type='button' onClick={()=>setIsLogin(!isLogin)}>{isLogin? "Need an account? Register":"Already have an account? Login"}</button>
      </form>
    </div>
  );
}

export default AuthForm;