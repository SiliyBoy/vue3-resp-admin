import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// @ts-ignore
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

// @ts-ignore
import SvgIcon from '@/components/Svglcon/index.vue';
// 引入路由
import router from './router'
// 引入仓库
import pinia from './store'

// @ts-ignore
import 'virtual:svg-icons-register'
// 全局组件的引用
// @ts-ignore
import globalComponent from '@/components'
// 引入暗黑模式下的样式
import 'element-plus/theme-chalk/dark/css-vars.css'
// 引入深拷贝的方法
// @ts-ignore
const app = createApp(App)

app.use(ElementPlus, {
    locale: zhCn
});
// 定义全局组件
// app.component('Svglcon',SvgIcon)
// 引入自定义指令文件
// @ts-ignore
import {isHasButton} from '@/directive/ishas'
isHasButton(app)
// @ts-ignore
app.use(pinia).use(router).use(globalComponent);
app.mount('#app')



