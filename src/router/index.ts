import { createRouter,createWebHistory } from "vue-router";
import { constantRoute } from "./routes";
// 引入全局守卫的配置逻辑
// @ts-ignore
import {setupRouterGuard} from "@/permission"
let router=createRouter({
    history: createWebHistory(),
    routes: constantRoute,
    // 路由滚动？
    scrollBehavior(){
        return {
            left:0,
            top:0
        }
    }
})
setupRouterGuard(router)

export default router