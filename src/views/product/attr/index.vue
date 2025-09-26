<!-- 属性管理 -->
<template>
    <div>
        <Category :scene="scene"/>
        <el-card style="margin-top: 10px;">
            <div v-show="scene==1">
                <el-button type="primary" size="default" icon="Plus" :disabled="!categoryStore.c3ID" @click="addAttr" v-has="`btn.Trademark.add`">Add Attribute</el-button>
                <!-- data -->
                <el-table border class="eltable" :data="attrArr">
                    <el-table-column label="序号" width="120px" type="index" align="center"></el-table-column>
                    <el-table-column label="属性名称" width="200px" align="center">
                        <template #="{row,$index}">
                            <pre style="color:royalblue; font-weight: bold;">{{ row.attrName }}</pre>
                        </template>
                    </el-table-column>
                    <!-- 属性中含有多个属性值需要遍历出来 -->
                    <el-table-column label="属性值名称">
                        <!-- #= 含义为接收默认插槽的值 -->
                        <template #="{row,$index}">
                            <el-tag v-for="(item,index) in row.attrValueList" :key="item.id" style="margin: 5px;">{{ item.valueName }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="200px">
                        <template #="{row,$index}">
                            <el-button type="warning" icon="Edit" size="small" @click="updateAttr(row)" v-has="`btn.Trademark.update`"></el-button>
                            <el-popconfirm title="Are you sure to delete this?" width="220px" @confirm="deleteAttr(row.id)">
                              <template #reference>
                                <el-button type="danger" icon="Delete" size="small" v-has="`btn.Trademark.remove`"></el-button>
                              </template>
                            </el-popconfirm>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div v-show="scene==2">
                <el-form :inline="true" style="margin:5px">
                    <el-form-item label="属性名称">
                        <el-input placeholder="请你输入属性名称" v-model="AttrParams.attrName"></el-input>
                    </el-form-item>
                </el-form> 
                <el-button type="primary" icon="Plus" :disabled="AttrParams.attrName?false:true" @click="addAttrValue">Add Attribute</el-button>
                <el-button type="danger" @click="cancel">Cancel</el-button>
                <el-table style="margin:10px 0" border :data="AttrParams.attrValueList">
                    <el-table-column label="序号" width="80px" type="index" align="center"></el-table-column>
                    <el-table-column label="属性值">
                        <!-- row表示AttrValueList数组内的每个属性对象 -->
                        <template #="{row,$index}">
                            <el-input placeholder="请添加一个属性值" v-model="row.valueName" size="small" v-if="row.flag" @blur="toWatch(row,$index)" :ref="(el:any)=>inputArr[$index]=el"></el-input>
                            <div v-else="!row.flag" @click="toEdit(row,$index)">{{ row.valueName }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作">
                        <template #="{row,$index}">
                            <el-button type="danger" size="small" icon="Delete" @click="AttrParams.attrValueList.splice($index,1)"></el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-button type="primary" @click="save">Save</el-button>
                <el-button type="danger" @click="cancel">Cancel</el-button>
            </div>
        </el-card>
    </div>
</template>
<script setup lang="ts">
// @ts-ignore
import useCategoryStore from '@/store/modules/category'
// @ts-ignore
import {reqAttr,saveAttr,removeAttr} from '@/api/product/attr/index'
import {watch,ref,reactive,nextTick,onBeforeUnmount} from 'vue'
// 引入ts类型限制
// @ts-ignore
import type {AttrResponseData,AttrData,AttrValue} from '@/api/product/attr/type'
import { ElMessage } from 'element-plus';
// 使用仓库
let categoryStore=useCategoryStore();
// 存储属性和属性值
let attrArr = ref<AttrData[]>([]);
// 场景值
let scene=ref<number>(1);
// 传递saveAttr或updateAttr所需要的参数
let AttrParams=reactive<AttrData>({
    // 属性名称
    attrName:'',
    // 属性所属的id
    categoryId:'',
    categoryLevel:3,
    // 属性值列表
    attrValueList:[],
})
// 自动对焦的业务，收集添加属性值的el-input的事件对象
let inputArr=ref<any[]>([]);
// 对c3id进行监视，如变化了，数值不未空获取属性列表
watch(()=>categoryStore.c3ID,()=>{
    if(categoryStore.c3ID){
        getAttr();
    }
})
// 获取属性，属性值的数据
const getAttr=async ()=>{
    const {c1ID,c2ID,c3ID}=categoryStore;
    // console.log(c1ID,c2ID,c3ID);
    let result=await reqAttr<AttrResponseData>(c1ID,c2ID,c3ID);
    if(result.code==200){
        attrArr.value=result.data;
    }
}
// 添加品牌属性
const addAttr=()=>{
    scene.value=2;
    // 再次点击时初始化提交AttrParams的值，使用object.assign
    AttrParams=Object.assign(AttrParams,
    {
     // 属性名称
     attrName:'',
     // 属性所属的id
     categoryId:'',
     categoryLevel:3,
     // 属性值列表
     attrValueList:[],
    });
    // 获取categoryId值(在c3ID变化，不为空时，修改提交数据c3ID的值)
    AttrParams.categoryId=categoryStore.c3ID;
}
const toWatch=(obj:AttrValue,index:number)=>{
    // row表示AttrValueList数组内的每个属性对象,index表示该属性对象在数组中的索引
    // 判断input不能转div的条件
    // 1.输入的值为空
    if(!('valueName' in obj)||obj.valueName.trim()==''){
        ElMessage({
            type:'error',
            message:'输入的值不能为空'
        })
        AttrParams.attrValueList.splice(index,1);
        return;
    }
    // 2.输入重复的属性时删除
    let repeat=AttrParams.attrValueList.find((e:any)=>{
        return e.valueName==obj.valueName;
    })
    if(repeat&&repeat!=obj){
        ElMessage({
            type:'error',
            message:'输入的值已经存在',
        })
        AttrParams.attrValueList.splice(index,1);
        return;
    }
    obj.flag=!obj.flag;
    console.log('toWatch中',inputArr.value);
}
const toEdit=(obj:AttrValue,index:number)=>{
    obj.flag=!obj.flag;
    // 用nectTick的原因div修改为input后dom还未渲染，inputArr无法立刻更新修改后的事件元素
    nextTick(()=>{
        // console.log(inputArr.value);
        inputArr.value[index].focus();
    })
}
// 修改品牌属性
const updateAttr=(row:any)=>{
    scene.value=2;
    // assign的浅拷贝解决方案
    Object.assign(AttrParams,JSON.parse(JSON.stringify(row)));
    // console.log(AttrParams);
}
const cancel=()=>{
    scene.value=1;
}
// 添加属性中的子属性
const addAttrValue=()=>{
    AttrParams.attrValueList.push({flag:true});
    nextTick(()=>{
        // console.log('addAttrValue中',inputArr.value);
        inputArr.value[inputArr.value.length-1].focus();
    })
}
// 删除属性
const deleteAttr=async(id:number)=>{
    // console.log(row)
    let result:any = await removeAttr(id);
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'Delete Successfully',
        })
        getAttr();
    }else{
        ElMessage({
            type:'error',
            message:'Fail To Delete',
        })    
    }
}
// 发起添加或修改的请求
const save=async ()=>{
    let result=await saveAttr(AttrParams);
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'Add successfully',
        })
        await getAttr();
        scene.value=1;
    }else{
        ElMessage({
            type:'error',
            message:'Fail to add',
        })
    }
    
}
// 在组件卸载时对仓库里的数据进行重置
onBeforeUnmount(()=>{
    categoryStore.$reset();
})
</script>
<style lang="scss" scoped>
.eltable{
    margin:10px 0;
}
</style>