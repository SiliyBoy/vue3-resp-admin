<template>
    <div>
        <Category :scene="scene"></Category>
        <div v-show="scene==1">
            <el-card style="margin: 8px 0;border-radius: 10px;" >
            <el-button type="primary" size="default" icon="Plus" :disabled="categoryStore.c3ID ? false : true" @click="addSPU" v-has="`btn.Spu.add`">Add SPU</el-button>
            <el-table style="margin:10px 0px;" border :data="spuPageRecords">
                <el-table-column label="序号" align="center" type="index" width="100px"></el-table-column>
                <el-table-column label="SPU名称" prop="spuName"></el-table-column>
                <el-table-column label="SPU描述" prop="description"></el-table-column>
                <el-table-column label="SPU操作" >
                    <template #="{row,$index}">
                        <el-button type="primary" icon="Plus" @click="addSKU(row)" v-has="`btn.Spu.addsku`"></el-button>
                        <el-button type="info" icon="View" plain @click="getSkuList(row)" v-has="`btn.Spu.skus`"></el-button>
                        <el-button type="warning" icon="Edit" @click="editSPU(row)" v-has="`btn.Spu.update`"></el-button>
                        <el-button type="danger" icon="Delete" @click="romoveSPU(row)" v-has="`btn.Spu.delete`"></el-button>
                    </template>
                </el-table-column>
            </el-table>
            <!-- 分页器 -->
            <el-pagination
                v-model:current-page="currentPage"
                v-model:page-size="pageSize"
                :page-sizes="[1,2,3]"
                :background="true"
                layout="prev, pager, next, jumper,->,total, sizes"
                :total="pageTotal"
                @current-change="getSpuPageList"
                @size-change="changeSize"
            />
        </el-card>
        </div>
        <!-- 场景的布置 -->
        <spuForm v-show="scene==2" @changeSpuFormScene="changeFormSC" ref="spu" :getSpuPageList="getSpuPageList"></spuForm>
        <skuForm v-show="scene==3" @changeSkuFormScene="changeFormSC" ref="sku"></skuForm>
        <el-dialog v-model="skuDisplay" title="SKU展示">
            <el-table :data="skuList" border stripe>
                <el-table-column label="SKU Name" prop="skuName"></el-table-column>
                <el-table-column label="SKU Price" prop="price"></el-table-column>
                <el-table-column label="SKU Weight" prop="weight"></el-table-column>
                <el-table-column label="SKU PIC">
                    <template #="{row}">
                        <img :src="row.skuDefaultImg" style="height: 100px;width: 100px;"></img>
                    </template>
                </el-table-column>
            </el-table>   
        </el-dialog>
    </div>
</template>
<script setup lang="ts">
import { ref,watch,onBeforeUnmount } from 'vue';
// @ts-ignore
import useCategoryStore from '@/store/modules/category'
// @ts-ignore
import {reqSpuPageList,reqSkuBySpuID,deleteSpu} from '@/api/product/spu/index'
// 引入类型规范
// @ts-ignore
import type {SpuData,records,SpuResponseData} from '@/api/product/spu/type'
// 引入场景组件,spuForm为添加，修改spu信息的时显示的组件,skuForm为添加sku信息的时显示的组件
import spuForm from './spuForm.vue';
import skuForm from './skuForm.vue';
import { ElMessage } from 'element-plus';
// scene 1为
let scene = ref<number>(1); 
// 目前的页数
let currentPage=ref<number>(1);
// 一页几个
let pageSize=ref<number>(3);
// 一共几个
let pageTotal=ref<number>(0);
// 使用仓库
let categoryStore=useCategoryStore();
// 存储SpuPageList的数据
let spuPageRecords=ref<records>([]);
// 获取SPUFORM的组件实例
let spu=ref();
// 获取SKUFORM的组件实例
let sku=ref();
// 储存sku的数据
let skuList=ref<any>([]);
// 显示sku dialog
let skuDisplay=ref<boolean>(false);
watch(()=>categoryStore.c3ID,()=>{
    if(categoryStore.c3ID){
        getSpuPageList();
    }
})
const getSpuPageList=async(pager=1)=>{
    currentPage.value=pager;
    // console.log('in getSpuPageList')
    let result:SpuResponseData=await reqSpuPageList(currentPage.value,pageSize.value,categoryStore.c3ID);
    if(result.code==200){
        // console.log(spuPageRecords);
        spuPageRecords.value=result.data.records;
        pageTotal.value=result.data.total;
    }
}
const changeSize=()=>{
    // 更改页面数量后，默认显示第一页
    getSpuPageList();
}
// 点击addAttr和edit按钮进入场景2
const addSPU=()=>{
    scene.value=2;
    spu.value.initAddSpuData(categoryStore.c3ID);
}
const editSPU=(obj:any)=>{
    scene.value=2;
    spu.value.initEditSpuData(obj);
}
// addSKU
const addSKU=(obj:any)=>{
    scene.value=3;
    // console.log('editSPU',obj);
    // console.log('click addSKU');
    sku.value.initAddSkuData(obj,categoryStore.c1ID,categoryStore.c2ID);
}
// 自定义函数，接收场景值的更改
const changeFormSC=(e:number)=>{
    scene.value=e;
}
const getSkuList=async(obj:any)=>{
    let result=await reqSkuBySpuID(obj.id);
    if(result.code==200){
        skuList.value=result.data;
        skuDisplay.value=true;
    }
}
const romoveSPU=async(obj:any)=>{
    let result=await deleteSpu(obj.id);
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'删除成功',
        })
        getSpuPageList(pageSize.value>1?currentPage.value:currentPage.value-1);
    }
}
onBeforeUnmount(()=>{
    categoryStore.$reset();
})
</script>
<style lang="sass">
</style>