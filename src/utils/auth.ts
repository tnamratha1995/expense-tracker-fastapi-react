export const getToken = () =>{
    return localStorage.getItem("access_token")
}

export const logout= () =>{
    return localStorage.removeItem("access_token")
}