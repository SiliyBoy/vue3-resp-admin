// SPU管理模块的接口
// @ts-ignore
import request from "@/utils/request";
import type {SpuResponseData} from './type';
// @ts-ignore
enum API {
    REQ_SPU_PAGE_LIST_URL="/admin/product/",

    REQ_BRAND_LIST_URL="/admin/product/baseTrademark/getTrademarkList",
    REQ_SPU_PIC_LIST_URL="/admin/product/spuImageList/",
    REQ_BASE_ATTR_LIST_URL="/admin/product/baseSaleAttrList",
    REQ_SPU_SALE_ATTR_LIST_URL="/admin/product/spuSaleAttrList/",

    DELET_SPU="/admin/product/deleteSpu/",
    UPDATE_SPU="/admin/product/updateSpuInfo",
    SAVE_SPU="/admin/product/saveSpuInfo",

    ADD_SKU="/admin/product/saveSkuInfo",
    REQ_SKU_BY_SPUID="/admin/product/findBySpuId/",
}
export const reqSpuPageList = (page:number,limit:number,c3ID:number|string)=>{
    return request.get<any,SpuResponseData>(API.REQ_SPU_PAGE_LIST_URL+`${page}/${limit}?category3Id=${c3ID}`);
}
export const reqBrandList=()=>{
    return request.get(API.REQ_BRAND_LIST_URL);
}
export const reqSpuPicList=(id:number)=>{
    return request.get<any,any>(API.REQ_SPU_PIC_LIST_URL+id);
}
export const reqBaseAttrList=()=>{
    return request.get<any,any>(API.REQ_BASE_ATTR_LIST_URL);
}
export const reqSpuSaleAttr=(id:number)=>{
    return request.get<any,any>(API.REQ_SPU_SALE_ATTR_LIST_URL+id)
}
export const updateAndSaveSpu=(data:any)=>{
    if(!data.id){
        return request.post<any,any>(API.SAVE_SPU,data);
    }else{
        return request.post<any,any>(API.UPDATE_SPU,data);
    }
}
export const addSKU=(data:any)=>{
    return request.post<any,any>(API.ADD_SKU,data);
}
export const reqSkuBySpuID=(id:number)=>{
    return request.get<any,any>(API.REQ_SKU_BY_SPUID+id);
}
export const deleteSpu=(id:number)=>{
    return request.delete<any,any>(API.DELET_SPU+id);
}
