// 对外暴露插件，
// @ts-ignore
import Svglcon from './Svglcon/index.vue';
// @ts-ignore
import Pagination from './Pagination/index.vue'
// @ts-ignore
import Category from './Category/index.vue'
//引入element-plus提供全部图标组件 
import * as ElementPlusIconsVue from '@element-plus/icons-vue'


const allGlobalComponent = {Svglcon,Pagination,Category}
export default{
    // app全局对象
    install(app:any){
        Object.keys(allGlobalComponent).forEach(key => {
    // @ts-ignore
    // 注册全局组件
            app.component(key,allGlobalComponent[key]);
        });
        // 将element-plus的图标注册为项目的全局组件
        for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
            app.component(key, component)
        }
    }
}