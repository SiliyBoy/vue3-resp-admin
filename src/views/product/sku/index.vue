<template>
    <el-card shadow="always">
        <div slot="header">
            <el-table style="margin:10px 0px;" border :data="skuList">
                <el-table-column label="NO" type="index"></el-table-column>
                <el-table-column label="Name" prop="skuName" align="center"></el-table-column>
                <el-table-column label="Des" prop="skuDesc"></el-table-column>
                <el-table-column label="Pic" align="center">
                    <template #="{row,$index}">
                        <img :src="row.skuDefaultImg" style="width:100px;height: 100px;">
                    </template>
                </el-table-column>
                <el-table-column label="Weight" prop="weight"></el-table-column>
                <el-table-column label="price" prop="price"></el-table-column>
                <el-table-column label="operation" style="width: 300px;">
                    <template #="{row,$index}">
                        <el-button type="warning" size="small" :icon="row.isSale?'Upload':'Download'" @click="updataSale(row)" v-has="`btn.Sku.updown`"></el-button>
                        <el-button type="info" size="small" icon="Edit" @click="" v-has="`btn.Sku.update`"></el-button>
                        <el-button type="primary" size="small" icon="InfoFilled" @click="showSkuInfo(row)" v-has="`btn.Sku.detail`"></el-button>
                        <el-button type="danger" size="small" icon="Delete" @click="romoveSku(row)" v-has="`btn.Sku.remove`"></el-button>
                    </template>
                </el-table-column>
            </el-table>
            <el-pagination
                v-model:current-page="currentPage"
                v-model:page-size="pageSize"
                :page-sizes="[1,2,3]"
                :background="true"
                layout="prev, pager, next, jumper,->,total, sizes"
                :total="pageTotal"
                @current-change="getSkuList"
                @size-change="changeSize"
            />
            <el-drawer
            v-model="drawer"
            title="DISPLAY SKU INFOMATION"
            size="50%"
            :before-close="handleClose"
            >
                <el-row style="margin: 10px;">
                    <el-col :span="5">Name</el-col>
                    <el-col :span="15":offset="4" style="margin:10px;">{{ skuInfoList.skuName }}</el-col>
                </el-row> 
                <el-row style="margin: 10px;">
                    <el-col :span="5">DES</el-col>
                    <el-col :span="15":offset="4" style="margin:10px;">{{ skuInfoList.skuDesc }}</el-col>
                </el-row>
                <el-row style="margin: 10px;">
                    <el-col :span="5">PRICE</el-col>
                    <el-col :span="15":offset="4" style="margin:10px;">{{ skuInfoList.price }}</el-col>
                </el-row>
                <el-row style="margin: 20px 10px;">
                    <el-col :span="5">SALE ATTR</el-col>
                    <el-col :span="19">
                        <template #="{row,$index}">
                            <el-tag type="primary" size="small" style="margin:10px;" v-for="(item, index) in skuInfoList.skuSaleAttrValueList" :key="item.id">{{ item.saleAttrValueName }}</el-tag>
                        </template>
                    </el-col>
                </el-row>
                <el-row style="margin: 20px 10px;">
                    <el-col :span="5">PLATEFORM ATTR</el-col>
                    <el-col :span="19">
                        <template #="{row,$index}">
                            <el-tag type="primary" size="small" style="margin:10px;" v-for="(item, index) in skuInfoList.skuAttrValueList" :key="item.id">{{ item.valueName }}</el-tag>
                        </template>
                    </el-col>
                </el-row>
                <el-row style="margin: 80px 10px">
                    <el-col :span="5">GOODS PIC</el-col>
                    <el-col :span="19">
                        <el-carousel :interval="4000" type="card" height="200px" card-scale="0.5" width="200px">
                          <el-carousel-item v-for="item in skuInfoList.skuImageList" :key="item">
                            <h3 text="2xl" justify="center">
                                <img :src="item.imgUrl" style="width: 100%;height: 100%;"></img>
                            </h3>
                          </el-carousel-item>
                        </el-carousel>
                    </el-col>
                </el-row>
            </el-drawer>
        </div>
    </el-card>
</template>
<script setup lang="ts">
import { ref,onBeforeMount } from 'vue';
// @ts-ignore
import {reqSkuList,onSaleSku,cancelSaleSku,reqSkuInfo,deleteSku} from '@/api/product/sku/index';
import { ElMessage, ElMessageBox } from 'element-plus';
let currentPage=ref(1);
let pageSize=ref(3);
let pageTotal=ref(0);
let skuList=ref<any>([]);
let skuInfoList=ref<any>([]);
// drawer参数
const drawer = ref(false);
const handleClose = (done: () => void) => {
  ElMessageBox.confirm('Are you sure you want to close this?')
    .then(() => {
      done()
    })
    .catch(() => {
      // catch error
    })
}
// 展示单条sku的信息
const showSkuInfo=async(row:any)=>{
    drawer.value=true;
    console.log('showSkuInfo');
    let result=await reqSkuInfo(row.id);
    if(result.code==200){
        console.log(result.data);
        skuInfoList.value=result.data;
    }
}
// 展示所有的sku的信息
const getSkuList=async()=>{
    let result=await reqSkuList(currentPage.value,pageSize.value);
    if(result.code==200){
        // console.log(result.data);
        pageTotal.value=result.data.total;
        skuList.value=result.data.records;
    }
}
const changeSize=()=>{
    // 据测试在size的值改变时v-model:current-page会改变
    // console.log('pageSize',pageSize.value);
    // console.log(e);
    currentPage.value=1;
    getSkuList();
}
// row传递的是skuList中每个对象的引用
const updataSale=async(row:any)=>{
    if(row.isSale){
        let result=await cancelSaleSku(row.id);
        if(result.code==200){
            row.isSale=0;
            getSkuList();
            ElMessage({
                type:'success',
                message:'下架成功',
            })
        }
        console.log(row.isSale);
    }else{
        let result=await onSaleSku(row.id);
        if(result.code==200){
            row.isSale=1;
            getSkuList();
            ElMessage({
                type:'success',
                message:'上架成功',
            })
        }
        console.log(row.isSale);
    }
}
// 删除单条sku的信息
const romoveSku=async(row:any)=>{
    let result=await deleteSku(row.id);
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'Delete successfully',
        })
        currentPage.value=currentPage.value>1?currentPage.value:currentPage.value-1;
        getSkuList();
    }else{
        ElMessage({
            type:'error',
            message:'Fail to delete',
        })
    }
}
onBeforeMount(()=>{
    getSkuList();
})
</script>
<style scoped>
.el-carousel__item h3 {
  color: #475669;
  opacity: 0.75;
  line-height: 200px;
  margin: 0;
  text-align: center;
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>