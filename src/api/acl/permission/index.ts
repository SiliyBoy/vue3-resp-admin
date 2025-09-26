// @ts-ignore
import request from "@/utils/request";
// @ts-ignore
enum API{
    REQ_ALL_PERMISSION_URL="/admin/acl/permission",
    REQ_UPDATE_PERMISSION_MENU_URL="/admin/acl/permission/update",
    REQ_SAVE_PERMISSION_MENU_URL="/admin/acl/permission/save",
    REQ_DELETE_PERMISSION_MENU_URL="/admin/acl/permission/remove/"
}
export const reqAllPermissionList=()=>{
    return request.get(API.REQ_ALL_PERMISSION_URL)
}
export const reqSaveAndUpdateMenu=(data:any)=>{
    if(data.id){
        return request.put(API.REQ_UPDATE_PERMISSION_MENU_URL,data)
    }else{
        return request.post(API.REQ_SAVE_PERMISSION_MENU_URL,data)
    }
}
export const reqDelteMenu=(id:number)=>{
    return request.delete(API.REQ_DELETE_PERMISSION_MENU_URL+id);
}