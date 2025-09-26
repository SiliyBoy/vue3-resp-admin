// @ts-ignore
import request from "@/utils/request";
import type {TradeMarkResponseData,TradeMark} from './type'
// 品牌管理接口地址
// @ts-ignore
enum API{
    TRADEMARK_URL="/admin/product/baseTrademark",
    ADDTRADEMARK_URL="/admin/product/baseTrademark/save",
    UPDATETRADEMARK_URL="/admin/product/baseTrademark/update",
    DEELETRADEMARK_URL="/admin/product/baseTrademark/remove/",
}
// 传入参数 1.page获取第几页 2.获取几个已有品牌个数
export const reqHasTrademark=(page:number,limit:number)=>request.get<any,TradeMarkResponseData>(API.TRADEMARK_URL+`/${page}/${limit}`)
// 添加和修改已有品牌的接口方法
export const reqAddOrUpdateTrademark=(data:TradeMark)=>{
    // @ts-ignore
    if(data.id){
        // 是修改操作
        return request.put<any,any>(API.UPDATETRADEMARK_URL,data)
    } else {
        return request.post<any,any>(API.ADDTRADEMARK_URL,data)
    }
}
// 删除已有的品牌接口
export const reqDeleteTrademark=(id:number)=>{
    return request.delete<any,any>(API.DEELETRADEMARK_URL+id);
}