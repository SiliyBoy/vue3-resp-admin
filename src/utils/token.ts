export const SET_TOKEN=(key:string,value:string)=>{
    localStorage.setItem(key,value)
}
export const REMOVE_TOKEN=(key:string)=>{
    localStorage.removeItem(key)
}
export const GET_TOKEN=(key:string)=>{
    return localStorage.getItem(key)
}