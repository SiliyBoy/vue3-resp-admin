// 品牌属性接口
// @ts-ignore
import request from "@/utils/request";
import type {CategoryResponseData,AttrResponseData,AttrData} from './type'
// @ts-ignore
enum API{
    GETCATEGORY_1_URL="/admin/product/getCategory1",
    GETCATEGORY_2_URL="/admin/product/getCategory2/",
    GETCATEGORY_3_URL="/admin/product/getCategory3/",
    GETATTR_URL="/admin/product/attrInfoList/",
    SAVEATTR_URL="/admin/product/saveAttrInfo",
    DELETEATTR_URL="/admin/product/deleteAttr/",
}
export const reqCG1=()=>{
    return request.get<any,CategoryResponseData>(API.GETCATEGORY_1_URL);
}
export const reqCG2=(id:number)=>{
    return request.get<any,CategoryResponseData>(API.GETCATEGORY_2_URL+id);
}
export const reqCG3=(id:number)=>{
    return request.get<any,CategoryResponseData>(API.GETCATEGORY_3_URL+id);
}
export const reqAttr=(idCG1:number|string,idCG2:number|string,idCG3:number|string)=>{
    return request.get<any,AttrResponseData>(API.GETATTR_URL+`${idCG1}/${idCG2}/${idCG3}`);
}
export const saveAttr=(data:AttrData)=>{
    return request.post<any,any>(API.SAVEATTR_URL,data);
}
export const removeAttr=(id:number)=>{
    return request.delete<any,any>(API.DELETEATTR_URL+id);
}