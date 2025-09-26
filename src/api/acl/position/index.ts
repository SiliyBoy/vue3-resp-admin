// @ts-ignore
import request from "@/utils/request";
import type {getUserResponse,AssignRoleData} from "./type"

// @ts-ignore
enum API{
    REQ_USER_PAGE_LIST_URL="/admin/acl/user/",
    ADD_USER_URL="/admin/acl/user/save",
    UPDATE_USER_URL="/admin/acl/user/update",
    // 获取当前角色的职位接口
    ALLROLE_USER_URL="/admin/acl/user/toAssign/",
    ASSIGN_USER_URL="/admin/acl/user/doAssignRole",
    DELETE_USER_URL="/admin/acl/user/remove/",
    DELETE_A_SET_USER_URL="/admin/acl/user/batchRemove",
}
export const reqUserPageList=(pager:number,limit:number,name:string)=>{
    return request.get<any,getUserResponse>(API.REQ_USER_PAGE_LIST_URL+`${pager}/${limit}?username=${name}`);
}
export const addAndUpdateUser=(data:any)=>{
    if(data.id){
        return request.put(API.UPDATE_USER_URL,data);
    }else{
        return request.post(API.ADD_USER_URL,data);
    }
}
export const reqALLRole=(id:number)=>{
    return request.get(API.ALLROLE_USER_URL+id);
}
export const reqAssginRole=(data:AssignRoleData)=>{
    return request.post(API.ASSIGN_USER_URL,data);
}
export const reqDeleteUser=(id:number)=>{
    return request.delete(API.DELETE_USER_URL+id);
}
export const reqDeleteSetUser=(data:any)=>{
    return request.delete(API.DELETE_A_SET_USER_URL,{data});
}