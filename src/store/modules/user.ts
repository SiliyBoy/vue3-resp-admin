import { defineStore } from "pinia";
import { reqLogin,reqUserInfo,reqLogOut } from "../../api/user";
import type {UserState} from "./types/type"
// 获取操作token的方法
import {GET_TOKEN,SET_TOKEN,REMOVE_TOKEN} from "../../utils/token"
// 引入接口参数的数据类型和返回值的数据类型
import type{loginForm,loginResposeData,getUserInfoResData,logoutResponseData} from '../../api/user/type'
// 引入路由数组
// @ts-ignore
import {constantRoute,asyncRoute,anyRoute} from '@/router/routes'
import router from "../../router";
// @ts-ignore
import cloneDeep from 'lodash/cloneDeep'
let ownAsyncRoute:any
function filterAsyncRoute(asyncRoute:any,routes:any){
    return asyncRoute.filter((e:any) => {
        if(routes.includes(e.name)){
            if(e.children&&e.children.length>0){
                e.children=filterAsyncRoute(e.children,routes)
            }
            return true
        }
    });
}
// 创建用户仓库
const useUserStore = defineStore('User', {
    state: ():UserState => {
        return {
            // token有存在的必要吗，可以只用localStorage吗
            token:GET_TOKEN("TOKEN"),
            // 让layout menu可以更容易拿到常量路由数组
            menuRoutes:constantRoute,
            // 从服务器获得，在此进行替换
            username:'',
            avator:'',
            buttons:[],
        }
    },
    actions: {
        //用户登录的办法
        async userLogin(data: loginForm) {
            let result:loginResposeData = await reqLogin(data)
            if (result.code == 200) {
                // 为pinia仓库存储token，由于vuex|pinia存储数据利用js对象
                this.token=(result.data) as string
                SET_TOKEN('TOKEN',(result.data as string))
            }else{
                return Promise.reject(new Error(result.data))
            }
        },
        // 获取用户信息的办法
        async getUserInfo(){
            let result:getUserInfoResData=await reqUserInfo()
            if(result.code==200){
                this.username=result.data.name
                this.avator=result.data.avator
                this.buttons=result.data.buttons
                ownAsyncRoute=filterAsyncRoute(cloneDeep(asyncRoute),result.data.routes)
                this.menuRoutes=[...constantRoute,...ownAsyncRoute,anyRoute];
                [...ownAsyncRoute,anyRoute].forEach((e:any) => {
                    router.addRoute(e);
                });
                console.log(ownAsyncRoute)
                return 'ok'
            }else{
                return Promise.reject(new Error(result.message));
            }
        },
        async loginOut(){
            let result:logoutResponseData=await reqLogOut();
            if(result.code==200){
                REMOVE_TOKEN('TOKEN')
                this.username=''
                this.token=''
                this.avator=''
                ownAsyncRoute.forEach((e:any) => {
                  // 只移除动态添加的路由，保留基础路由
                  if (e.name) {
                    router.removeRoute(e.name);
                  }
                });
                return 'ok'
            }else{
                return Promise.reject(new Error)
            } 
        },
    },
    getters: {

    }
})
export default useUserStore

