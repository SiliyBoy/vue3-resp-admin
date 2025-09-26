<!-- 品牌管理中共享的组件 -->
<template>
    <el-card style="border-radius: 10px;">
        <el-form :inline="true" class="formContainer">
            <el-form-item label="一级分类">
                <el-select  v-model="categoryStore.c1ID" style="width: 230px;" :disabled="scene!=1?true:false" @change="handle1">
                    <el-option v-for="elm in categoryStore.c1Arr" :label="elm.name" :key="elm.id" :value="elm.id"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="二级分类"> 
                <el-select v-model="categoryStore.c2ID" style="width: 240px;" :disabled="scene!=1?true:false" @change="handle2">
                    <el-option v-for="elm in categoryStore.c2Arr" :label="elm.name" :key="elm.id" :value="elm.id"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="三级分类">
                <el-select v-model="categoryStore.c3ID" style="width: 240px;" :disabled="scene!=1?true:false">
                    <el-option v-for="elm in categoryStore.c3Arr" :label="elm.name" :key="elm.id" :value="elm.id"></el-option>
                </el-select>
            </el-form-item>
        </el-form>
    </el-card>    
</template>
<script lang="ts" setup>
import {onMounted} from 'vue'
import useCategoryStore from '../../store/modules/category';
// import 
let categoryStore=useCategoryStore();
onMounted(()=>{
    categoryStore.getCG1();
})

// 什么时候发请求getCG2的请求，1.监听CGid变化时2.select change事件触发时
// 第一个选项卡被选中
const handle1=()=>{
    // 重置第二，三个选择框的的内容
    // 并重新设置第二个选择框的内容
    categoryStore.c2ID='';
    categoryStore.c2Arr=[];
    categoryStore.getCG2();

    categoryStore.c3ID='';
    categoryStore.c3Arr=[];
}
const handle2=()=>{
    // 重置第三个选择框的的内容
    // 并重新设置第三个选择框的内容
    categoryStore.c3ID='';
    categoryStore.c3Arr=[];
    categoryStore.getCG3();
}
// 更加scene的值判断是否禁用
defineProps(['scene']);
</script>
<style lang="css">
.formContainer{
    align-items: center;
    display:flex;
    justify-content: space-around;
    margin-top: 5px;
}
</style>