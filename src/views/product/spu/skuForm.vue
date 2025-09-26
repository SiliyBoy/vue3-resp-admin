<template>
    <div class="sku-form-container">
        <!-- Form content will go here -->
        <el-card style="border-radius: 10px;">
            <el-form size="normal" label-width="140px" border>
            <el-form-item label="SKU name">
                <el-input placeholder="Name" size="normal" clearable v-model="SkuParams.skuName"></el-input>
            </el-form-item>
            <el-form-item label="Price">
                <el-input placeholder="Price($)" size="normal" clearable v-model="SkuParams.price"></el-input>
            </el-form-item>
            <el-form-item label="Weight">
                <el-input placeholder="Weight(G)" size="normal" clearable v-model="SkuParams.weight"></el-input>
            </el-form-item>
            <el-form-item label="SKU Description">
                <el-input placeholder="SKU Description" size="normal" clearable v-model="SkuParams.skuDesc"></el-input>
            </el-form-item>
            <el-form-item label="Platform Attr" :inline="true">
                <el-form :inline="true" size="default">
                    <el-form-item v-for="(e1, index) in attrList" :key="e1.id" :label="e1.attrName" style="margin: 0 90px 10px 0">
                            <el-select placeholder="请输入" style="width: 150px;" v-model="e1.SpuAttrAndValue">
                                <el-option v-for="(e2,index) in e1.attrValueList" :label="e2.valueName" :key="e2.id" :value="`${e1.id}:${e2.id}`"></el-option>
                            </el-select>
                    </el-form-item>
                </el-form>
            </el-form-item>
            <el-form-item label="Sale Attr">
                <el-form :inline="true" size="default">
                    <el-form-item v-for="(e1, index) in saleAttrList" :key="e1.id" :label="e1.saleAttrName">
                        <el-select placeholder="请输入" style="width: 150px;" v-model="e1.SpuAttrAndValue">
                            <el-option v-for="(e2,index) in e1.spuSaleAttrValueList" :label="e2.saleAttrValueName" :key="e2.id" :value="`${e1.id}:${e2.id}`"></el-option>
                        </el-select>
                    </el-form-item>
                </el-form>
            </el-form-item>
            <el-form-item label="SKU pic">
                <el-table border stripe :data="spuPicList" ref="picTab">
                    <el-table-column type="selection"></el-table-column>
                    <el-table-column label="图片" align="center">
                        <template #="{row,$index}">
                            <img :src="row.imgUrl" style="width: 100px;height: 100px;"></img>
                        </template>
                    </el-table-column>
                    <el-table-column label="名称" :prop="``">
                        <template #="{row,$index}">
                            {{ row.imgName.slice(0,-5) }}
                        </template>
                    </el-table-column>
                    <el-table-column label="操作">
                        <template #="{row,$index}">
                            <el-button size="small" @click="chooseDefaultPic(row)">默认图片</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-form-item>
            <el-form-item >
                <el-button type="primary" size="default" icon="Plus" @click="addSku">Add SKU</el-button>
                <el-button size="default" @click="cancel" style="width: 110px;">Cancel</el-button>
            </el-form-item>
        </el-form>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import {  ref } from 'vue'
// @ts-ignore
import {reqAttr} from '@/api/product/attr/index';
// @ts-ignore
import {reqSpuPicList,reqSpuSaleAttr,addSKU} from '@/api/product/spu/index';
import { ElMessage } from 'element-plus';
let spuPicList=ref<any>([]);
// 收集平台属性
let attrList=ref<any>([]);
let saleAttrList=ref<any>([]);
let $emit=defineEmits(['changeSkuFormScene']);
// get picTab 组件
let picTab=ref();
let SkuParams=ref({category3Id:"",spuId:"",tmId:"",skuName:"",price:"",weight:"",skuDesc:"",skuAttrValueList:[],skuSaleAttrValueList:[],skuDefaultImg:"",});
// 需要请求什么数据? 1.3个cgID值请求属性值，2.id 请求pic和spuSaleAttr
const initAddSkuData=async(obj:any,c1ID:number,c2ID:number)=>{
    // init SkuParams
    SkuParams.value={category3Id:"",spuId:"",tmId:"",skuName:"",price:"",weight:"",skuDesc:"",skuAttrValueList:[],skuSaleAttrValueList:[],skuDefaultImg:"",}
    // console.log('initAddSkuData',obj);
    const {id,category3Id,tmId}=obj
    // 三级分类ID
    SkuParams.value.category3Id=category3Id;
    // 品牌ID
    SkuParams.value.tmId=tmId;
    // SPU ID
    SkuParams.value.spuId=id;
    let result_attr=await reqAttr(c1ID,c2ID,category3Id);
    let result_img=await reqSpuPicList(id);
    let result_saleAttr=await reqSpuSaleAttr(id);
    if(result_attr.code==200 && result_img.code==200 && result_saleAttr.code==200){
        spuPicList.value=result_img.data;
        attrList.value=result_attr.data;
        saleAttrList.value=result_saleAttr.data;
        // console.log('attrList',attrList.value);
        // console.log('saleAttrList',saleAttrList.value);
    }else{
        ElMessage({
            type:'error',
            message:'Fail to request the data',
        })
    }
}
const cancel=()=>{
    // 放回场景2
    $emit('changeSkuFormScene',1);
}
const chooseDefaultPic=(obj:any)=>{
    // 排他
    picTab.value.data.forEach((e:any) => {
        picTab.value.toggleRowSelection(e,false);
    });
    // console.log(picTab.value);
    picTab.value.toggleRowSelection(obj,true);
    SkuParams.value.skuDefaultImg=obj.imgUrl;
}
const addSku=async()=>{
    // 收集数据，发起添加sku的请求
    // console.log(SkuParams);
    // console.log('saleAttrList',saleAttrList.value);
    // console.log('attrList',attrList.value);
    SkuParams.value.skuSaleAttrValueList=saleAttrList.value.reduce((pre:any,next:any)=>{
        if(next.SpuAttrAndValue){
           let [attrId,valueId] = next.SpuAttrAndValue.split(':');
           pre.push({attrId,valueId});
        }
        return pre;
    },[]);
    SkuParams.value.skuAttrValueList=attrList.value.reduce((pre:any,next:any)=>{
        if(next.SpuAttrAndValue){
           let [saleAttrId,saleValueId] = next.SpuAttrAndValue.split(':');
           pre.push({saleAttrId,saleValueId});
        }
        return pre;
    },[]);
    console.log('SkuParams',SkuParams);
    let result_addSKU=await addSKU(SkuParams.value);
    if(result_addSKU.code==200){
        ElMessage({
            type:'success',
            message:'Add SKU Successfully',
        });
        $emit('changeSkuFormScene',1);
    }else{
        ElMessage({
            type:'error',
            message:'Fail to Add SKU',
        })
    }
}
defineExpose({initAddSkuData});
</script>

<style scoped>
.sku-form-container {
    margin-top: 8px;
    max-height: 80vh;
    /* overflow: auto; */
}
el-select{
    width: 1050px;
}
</style>