import axios from "axios";
import { ElMessage } from "element-plus";
import useUserStore from "../store/modules/user";
import { GET_TOKEN } from "./token";
let request = axios.create({
    baseURL:import.meta.env.VITE_APP_BASE_API,
    timeout:5000
})
// request实例添加请求与响应拦截器(在请求发出之前会在此处进行拦截，在数据返回时也同样会被拦截)
request.interceptors.request.use((config)=>{
    let userStore=useUserStore()
    // 携带用户的token
    if(userStore.token){
        // config.headers.token=userStore.token
        config.headers.token=GET_TOKEN('TOKEN')
    }
    return config;
})
request.interceptors.response.use((response)=>{
    return response.data
},
// 处理网络错误请求，可以根据error上面的状态码处理错误
    (error)=>{
    let message='';
    let status =error.response.status;
    switch(status){
        case 401:
            message='token过期'
            break;
        case 403:
            message="无权访问"
            break;
        case 404:
            message="请求地址错误"
            break;
        case 500:
            message="服务器出现问题"
            break;
        default:
            message="网络错误"
    }
    ElMessage({
        type:'error',
        message
    })
    // 为什么，有什么作用？
    return Promise.reject(error);
})

export default request 