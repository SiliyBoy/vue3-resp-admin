interface ResponseData{
    code:number,
    message:string,
    ok:string
}
// 已有品牌的ts数据类型
export interface TradeMark{
    id?:number;
    tmName:string;
    loginUrl:string
    // createTime:string
    // updateTime:string
}
// 全部已有品牌数据的ts类型
export type records=TradeMark[];
// 服务器返回值的类型
export interface TradeMarkResponseData extends ResponseData{
    data:{
        records:records,
        total:number,
        size:number,
        current:number,
        searchCount:boolean,
        page:number
    }
} 