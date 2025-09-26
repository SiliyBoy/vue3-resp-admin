// 返回分类请求中的数据的每个元素的信息
export interface CateoryObj{
    id:number|string;
    name:string;
    category1id?:number;
    category2id?:number;
}
// 返回分类请求中的基本信息
export interface ResponseData{
    message:string;
    code:number;
    ok:boolean;
}
// 返回分类请求的数据
export interface CategoryResponseData extends ResponseData{
    data:cateoryObj[]
} 
// 属性与属性值的ts类型
// 每一个属性值
export interface AttrValue{
    id?:number;
    valueName:string;
    attrId?:number;
    // 用来进行input和div展示的判断,true展示input框，false展示div
    flag?:boolean;
}
export type AttrValueList=AttrValue[];
// 每一个属性
export interface AttrData{
    id?:number;
    attrName:string;
    categoryId:number|string;
    // 如果设置number和string的联合类型，如果传递的数据中参数要求的类型是一个number但传递的类型是string会发生什么
    categoryLevel:number;
    attrValueList:AttrValueList
}
// 请求属性接口返回数据的类型
export interface AttrResponseData extends ResponseData{
    data:AttrData[];
}
// 分析添加和保存属性接口的参数，对上述类型进行修改
// 分析其中id和attrId代表着什么