// @ts-ignore
import request from "@/utils/request";

// @ts-ignore
enum API{
    reqSKU_URL="/admin/product/list/",
    CANCEL_SALE_URL="/admin/product/cancelSale/",
    ONSALE_URL="/admin/product/onSale/",
    DELETE_SKU_URL="/admin/product/deleteSku/",
    REQ_SKU_INFO_URL="/admin/product/getSkuInfo/"
}
export const reqSkuList=(page:number,size:number)=>{
    return request.get(API.reqSKU_URL+`${page}/${size}`);
}
export const onSaleSku=(id:number)=>{
    return request.get(API.ONSALE_URL+id);
}
export const cancelSaleSku=(id:number)=>{
    return request.get(API.CANCEL_SALE_URL+id);
}
export const deleteSku=(id:number)=>{
    return request.delete(API.DELETE_SKU_URL+id);
}
export const reqSkuInfo=(id:number)=>{
    return request.get(API.REQ_SKU_INFO_URL+id);
}   