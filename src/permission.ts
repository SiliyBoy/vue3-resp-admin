import type { Router } from 'vue-router'
// @ts-ignore
import nprogress from 'nprogress';
import 'nprogress/nprogress.css'
nprogress.configure({ showSpinner: false })
import useUserStore from './store/modules/user';
import pinia from './store';
// 从组件外边拿变量需要引入pinia，Pinia Store初始化过早

export function setupRouterGuard(router: Router) {
    router.beforeEach(async (to: any, from: any, next: any) => {
        nprogress.start();

        const userStore = useUserStore(pinia);
        const token = userStore.token
        const username = userStore.username
        // console.log(`[路由守卫] 路径: ${to.path}, token: ${token}, username: ${username}`);

        if (token) {
            if (to.path == '/login') {
                next({ path: '/' })
            } else {
                if (username) {
                    next();
                } else {
                    try {
                        await userStore.getUserInfo()
                        // 刷新的时候可能出现已经获取用户信息，但是异步路由还未加载完毕
                        next({...to})
                    } catch (error) {
                        // token过期，或被手动修改
                        await userStore.loginOut()
                        next({ path: '/login' ,query:{redirect:to.path}})
                    }
                }
            }
        } else {
            // 未登录
            if (to.path == '/login') {
                next();
            } else {
                next({ path: '/login', query: { redirect: to.path } })
            }
        }
    })
    router.afterEach((to: any, from: any) => {
        nprogress.done();
    })
}

// 路由鉴权 登录页面不能访问其他组件，登录完成不能访问登录组件
// 在访问组件之前带着token发请求获取用户信息，如果没有用户信息发送请求获取