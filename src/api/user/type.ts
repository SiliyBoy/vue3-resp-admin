// 定义用户相关的ts类型
// 校验登录输入的字段的ts类型
export interface loginForm{
    username:string,
    password:string
}

// 定义所以接口返回数据都拥有的所以ts类型
interface ResponseData{
    ok:boolean,
    message:string,
    code:number
}
export interface loginResposeData extends ResponseData{
    data:string;
}
export interface getUserInfoResData extends ResponseData{
    data:{
        avator:string;
        name:string;
        roles:string[];
        buttons:string[];
        routes:string[]
    }   
}
export interface logoutResponseData extends ResponseData{
    
}



