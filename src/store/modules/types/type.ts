import type { RouteRecordRaw } from "vue-router"
// @ts-ignore
import type {cateoryObj} from '@/api/attr/type'
// 定义小仓库数据state的内容
export interface UserState{
    token:string|null,
    menuRoutes:RouteRecordRaw[],
    username:string,
    avator:string,
    buttons:string[],
}

// 定义category仓库的数据类型
export interface categoryState{
    c1Arr:cateoryObj[],
    c1ID:number|string,
    c2Arr:cateoryObj[],
    c2ID:number|string,
    c3Arr:cateoryObj[],
    c3ID:number|string,
}