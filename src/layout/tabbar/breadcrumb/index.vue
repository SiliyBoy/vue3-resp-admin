<template>
    <el-icon style="margin-right:20px;" @click="changeIcon">
        <component :is="foldSettingStore.fold ? 'Fold':'Expand'" ></component>
    </el-icon>
    <el-breadcrumb separator-icon="ArrowRight" >
     <el-breadcrumb-item v-for="(item,index) in $route.matched" :key="index" :to="item.path" v-show="!(item.name=='layout') ">
        <span>{{ item.meta.title }}</span>
     </el-breadcrumb-item>
    </el-breadcrumb>      
</template>
<script lang="ts" setup>
// import { ArrowRight } from '@element-plus/icons-vue'
// import { inject,ref,onMounted } from 'vue';
// @ts-ignore
import useLayOutSettingStore from '@/store/modules/setting.ts'
import { useRoute } from 'vue-router'
let foldSettingStore=useLayOutSettingStore()
//判断折叠按钮是否被点击
const changeIcon=()=>{
    foldSettingStore.fold=!foldSettingStore.fold
}
// 使用$route.matched获取数据
const $route=useRoute()
</script>
<style lang="scss">
</style>