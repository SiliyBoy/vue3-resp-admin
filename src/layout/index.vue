<template>
    <div class="layout_container">
        <div class="layout_silder" :class="{fold:foldSettingStore.fold?true:false}">
            <!-- 动态添加类名的应用 -->
            <Logo></Logo>
            <el-scrollbar class="scrollbar">
                <!-- 菜单组件 -->
                 <!-- default-active参数的作用是什么:加载时默认激活菜单的index？ -->
                <el-menu :default-active="$route.path" :collapse="foldSettingStore.fold?true:false">
                     <Menu :menuList="userStore.menuRoutes"></Menu>
                </el-menu>
            </el-scrollbar>
        </div>
        <!-- 顶部模块 -->
        <div class="layout_tabbar" :class="{fold:foldSettingStore.fold?true:false}">
            <Tabbar></Tabbar>
        </div>
        <!-- 二级路由展示区 -->
        <div class="layout_main" :class="{fold:foldSettingStore.fold?true:false}">
            <Main></Main>
        </div>
    </div>
</template>
<script setup lang="ts">
// 获取路由对象
import {useRoute} from 'vue-router';
import Logo from './logo/index.vue'
import Menu from './menu/index.vue'
import Tabbar from './tabbar/index.vue'
// @ts-ignore
// 引入页面折叠的小仓库
import useLayOutSettingStore from '@/store/modules/setting';
// 获取用户相关的小仓库
// @ts-ignore
import useUserStore from '@/store/modules/user';
import Main from './main/index.vue'
let userStore = useUserStore()
let foldSettingStore = useLayOutSettingStore()

// 获取路由对象
const $route=useRoute();

</script>
<style lang="scss">
body{
    margin: 0;
    padding: 0;
}
.layout_container{
    position: relative;
    width: 100%;
    height: 100vh;
    overflow: hidden; 
    // background-color: #e54848;
    .layout_silder{
        width: $base-menu-width;
        height: 100vh;
        background-color:$base-menu-background;
        transition: all 0.5s;
        &.fold{
            width:$base-menu-fold-width
        }
        .scrollbar{
        width: 100%;
        height: calc(100vw - $base-menu-logo-height);
        box-sizing: border-box;
        }
    }
    .layout_tabbar{
        position: fixed;
        width: calc(100% - $base-menu-width);
        height: $base-tabbar-height;
        // background-color: royalblue;
        top: 0px;
        left: $base-menu-width;
        transition: all 0.5;
        &.fold{
            width:calc(100vw - $base-menu-fold-width);
            left: $base-menu-fold-width;
        }        
    }
    .layout_main{
        position: absolute;
        box-sizing: border-box;
        // width: calc(100% - $base-menu-width);
        height: calc(100vh - $base-tabbar-height);        
        // background-color: orange;
        left: $base-menu-width;
        right: 0;
        top: $base-tabbar-height;
        padding:20px;
        box-sizing: border-box;
        transition: all 0.5s;
        overflow: auto;
        &.fold{
            width:calc(100vw - $base-menu-fold-width);
            left: $base-menu-fold-width;
        }     
    }

}
</style>