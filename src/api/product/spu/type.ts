interface ReponseData {
    code:number,
    message:string,
    ok:boolean,
}
// 基础的SPU属性展示的数据类型
export interface SpuData {
    id:number,
    spuName:string,
    description:string
    category3Id: number
    tmId: number,
    spuImageList: null,
    spuSaleAttrList:null 
}
export type records = SpuData[];
export interface SpuResponseData extends ReponseData{
    records : records
    total: number,
    size: number,
    current: number,
    searchCount: boolean,
    pages: number,
}