const API_URL='http://127.0.0.1:8000'

export const registerUser= async(mode:"login"|"register", payload:{email:string;password:string})=>{
    const endpoint= mode === "login" ? "/auth/login" : "/auth/register";
    const response= await fetch(`${API_URL}${endpoint}`,
        {
            method: "POST",
            headers:{
                    "Content-Type":"application/json"
                },
            body: JSON.stringify(payload)
        }
    )
    const data= await response.json()
    return data
}