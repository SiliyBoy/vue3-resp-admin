<!-- 动态生成菜单，根据项目路由生成 -->
<template>
    <!-- <h1>动态生成菜单，根据项目路由生成</h1> -->
    <template v-for="(item) in menuList" :key="item.path">
        <!-- 无子路由 -->
        <template v-if="!item.children">
            <el-menu-item :index="item.path" v-if="!item.meta.hidden" @click="goRoute">
                    <el-icon>
                        <component :is="item.meta.icon"></component>
                    </el-icon>                
                <template #title>
                    <span>{{ item.meta.title }}</span>
                </template>
            </el-menu-item>
        </template>
            <!-- 有子路由且数量只有一个 -->
        <template v-if="item.children && item.children.length==1">
            <el-menu-item :index="item.children[0].path" v-if="!item.meta.hidden" @click="goRoute">
                    <el-icon>
                        <component :is="item.children[0].meta.icon"></component>
                    </el-icon>                 
                <template #title>                   
                    <span>{{ item.children[0].meta.title }}</span>
                </template>
            </el-menu-item>
        </template>
            <!-- 有子路由且数量大于一个 -->
        <template v-if="item.children && item.children.length>1">
            <el-sub-menu :index="item.path" v-if="!item.meta.hidden"> 
                <!-- index的作用 -->
                <template #title>
                    <el-icon>
                        <component :is="item.meta.icon"></component>
                    </el-icon>                     
                    <span>{{ item.meta.title }}</span>
                </template>
                <Menu :menuList="item.children"></Menu>
            </el-sub-menu>
        </template>
    </template>
</template>
<script setup lang="ts">
// import { Menu } from '@element-plus/icons-vue';
import {useRouter} from 'vue-router';
const $router=useRouter()


defineProps(['menuList'])
const goRoute=(vc:any)=>{
    $router.push(vc.index)
}
</script>
<script lang="ts">
export default {
    name:'Menu'
}
</script>
<style lang="scss"></style>