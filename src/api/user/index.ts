// 统一管理用户相关的接口
// 登录，获取用户信息
import request from "../../utils/request";
import type { loginForm,loginResposeData,getUserInfoResData,logoutResponseData } from "./type";


// @ts-ignore
enum API{
    LOGIN_URL='/admin/acl/index/login',
    USERINFO_URL='/admin/acl/index/info',
    LOGOUT_URL='/admin/acl/index/logout',
}

export const reqLogin=(data:loginForm)=>request.post<any,loginResposeData>(API.LOGIN_URL,data);
export const reqUserInfo=()=>request.get<any,getUserInfoResData>(API.USERINFO_URL);
export const reqLogOut=()=>request.post<any,logoutResponseData>(API.LOGOUT_URL);

