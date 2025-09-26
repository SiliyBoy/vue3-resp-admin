// @ts-ignore
import request from "@/utils/request";
// @ts-ignore
enum API{
    REQ_ROLE_PAGE_LIST_URL="/admin/acl/role/",
    REQ_UPDATE_ROLE_URL="/admin/acl/role/update",
    REQ_ADD_ROLE_URL="/admin/acl/role/save",
    REQ_GET_PERMISSION_URL="/admin/acl/permission/toAssign/",
    REQ_ASSIGN_PERMISSION_URL="/admin/acl/permission/doAssign?",
    REQ_DELETE_POSITION_URL="/admin/acl/permission/remove/"
}
export const reqRolePageList=(page:number,limit:number,keyword:string)=>{
    console.log(keyword);
    return request.get(API.REQ_ROLE_PAGE_LIST_URL+`${page}/${limit}?roleName=${keyword}`);
}
export const saveAndUpdateRole=(data:any)=>{
    // console.log(data,data['role_Id']);
    if(data['role_id']){
        return request.put(API.REQ_UPDATE_ROLE_URL,{data});
    }else{
        return request.post(API.REQ_ADD_ROLE_URL,data);
    }
}
export const reqAcqPermission=(id:number)=>{
    return request.get(API.REQ_GET_PERMISSION_URL+id);
}
export const reqAssignPermission=(id:number,permissionId:any)=>{
    return request.post(API.REQ_ASSIGN_PERMISSION_URL+`roleId=${id}&permissionId=${permissionId}`)
}
export const reqRemovePos=(id:number)=>{
    return request.delete(API.REQ_DELETE_POSITION_URL+id);
}
