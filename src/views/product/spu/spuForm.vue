<template>
    <div class="spu-form-container">
        <!-- Form content will go here -->
        <el-card>
            <el-form label-width="120px">
            <el-form-item label="SPU Name" >
                <el-input placeholder="请输入SPU的名字" v-model="spuObjStore.spuName"></el-input>
            </el-form-item>
            <el-form-item label="SPU Brand">
                    <el-select placeholder="请选择你的品牌" style="width: 340px;" v-model="spuObjStore.tmId">
                        <el-option v-for="v in brandList" :key="v.id" :label="v.tmName" :value="v.id"></el-option>       
                    </el-select>
            </el-form-item>
            <el-form-item label="SPU Description">
                <el-input placeholder="请输入你的SPU描述" v-model="spuObjStore.description"></el-input>
            </el-form-item>
            <el-form-item label="SPU Pictures">
                
                <el-upload
                  v-model:file-list="spuPicList"
                  action="/api/admin/product/fileUpload"
                  list-type="picture-card"
                  :on-preview="handlePictureCardPreview"
                  :on-remove="handleRemove"
                  :headers="headers"
                >
                  <el-icon><Plus /></el-icon>
                </el-upload>
                <el-dialog v-model="dialogVisible">
                  <img w-full :src="dialogImageUrl" alt="Preview Image" style="width: 60%;height: 60%;"/>
                </el-dialog>
            </el-form-item>
            <el-form-item label="SPU SaleAttr" class="spu-sale-attr">
                <el-select style="width: 340px;margin-right: 20px;" v-model="saleAttr">
                    <el-option v-for="(item, index) in unSelctedAttr" :key="item.id" :label="item.name" :value="`${item.id}:${item.name}`"></el-option>
                </el-select>
                <el-button type="primary" size="default" icon="Plus" @click="addSaleAttr" :disabled="saleAttr?false:true">Add Sale Attr</el-button>
            </el-form-item>
            <el-form-item>
                <el-table margin-right="20px" border :data="spuSaleAttr">
                    <el-table-column label="序号" width="100px" align="center" type="index"></el-table-column>
                    <el-table-column label="属性名" prop="saleAttrName"></el-table-column>
                    <el-table-column label="属性值">
                        <template #="{row,$index}">
                            <el-tag 
                                v-for="(tag,$index) in row.spuSaleAttrValueList" 
                                :key="tag.saleAttrValueName"
                                closable type="primary" 
                                plain style="margin:0 5px"
                                @close="row.spuSaleAttrValueList.splice($index,1)"
                            >
                              {{ tag.saleAttrValueName }}
                            </el-tag>
                            <el-input v-if="row.flag" size="small" @blur="addNewTagInput(row)" v-model="row.saleAttrValueName" style="width: 90px;margin-left: 5px;"></el-input>
                            <el-button v-else="!row.flag" class="button-new-tag" size="small" @click="addNewTagbtn(row)" style="margin-left: 5px;">+ New Tag</el-button>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作">
                        <template #="{row,$index}">
                            <el-button type="danger" size="small" icon="Delete" @click="spuSaleAttr.splice($index,1)"></el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-form-item>
            <el-form-item>
                <el-button type="primary" size="default" @click="confirm">确认</el-button>
                <el-button size="default" @click="cancel">取消</el-button>
            </el-form-item>
        </el-form>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { ref,computed } from 'vue'
// @ts-ignore
import {reqBrandList,reqSpuPicList,reqBaseAttrList,reqSpuSaleAttr,updateAndSaveSpu,reqSkuBySpuID} from '@/api/product/spu/index';
let brandList=ref<any>([]);
let spuPicList=ref<any>([]);
// 商品的sku拥有的所有属性值
let baseAttrList=ref<any>([]);
// 商品的sku当前拥有的属性值
let spuSaleAttr=ref<any>([]);
// 接受父组件传递的最初的spu obj,最后打包传递给接口的对象
let spuObjStore=ref<any>({});
// SPU SaleAttr选择的属性
let saleAttr=ref<string>('');
const props=defineProps(['getSpuPageList']);
// 过滤出未被分类出来的属性
let unSelctedAttr=computed(()=>{
    return baseAttrList.value.filter((e:any)=>{
        return spuSaleAttr.value.every((e1:any)=>e1.baseSaleAttrId!=e.id);
    })
})
// 点击取消按钮返回场景1,使用自定义事件向夫组件传递场景值
let $emit = defineEmits(['changeSpuFormScene']);
const cancel=()=>{
    // 返回场景1
    $emit('changeSpuFormScene',1);
}
const confirm=async()=>{
    // console.log(spuPicList.value);
    // console.log(spuObjStore.value);
    // updateAndSaveSpu()
    // 对数据进行格式化后提交更新请求
    spuObjStore.value.spuImageList=spuPicList.value.map((e:any)=>{
        return {
            imgName:e.name,
            imgUrl:(e.response && e.response.data) || e.url,
        }
    });
    spuObjStore.value.spuSaleAttrList=spuSaleAttr.value;
    // console.log('spuObjStore的值为：',spuObjStore.value);
    const result=await updateAndSaveSpu(spuObjStore.value);
    if(result.code==200){
        if(spuObjStore.value.id){
            ElMessage({
                type:'success',
                message:'Modifty Successfully',
            })
        }else{
            ElMessage({
                type:'success',
                message:'Add Successfully',
            })
        }

        props.getSpuPageList();
        $emit('changeSpuFormScene',1);
    }else{
        ElMessage({
            type:'error',
            message:'fail To Modifty',
        })
    }
}
// 添加销售属性
const addSaleAttr=()=>{
    let [id,name]=saleAttr.value.split(':');
    spuSaleAttr.value.push({baseSaleAttrId: Number(id), saleAttrName: name,spuSaleAttrValueList:[]});
    saleAttr.value='';
}
// 添加销售属性值的tag标签
const addNewTagbtn=(row:any)=>{
// flag显示tag标签，为false显示添加按钮
    // console.log('addNewTagbtn',row)
    row.saleAttrValueName='';
    row.flag=true; 
}
const addNewTagInput=(row:any)=>{
// input框变回添加按钮,把添加的数据格式化放到spuSaleAttrValueList中
// row传递的是地址还是复制，重新添加row.saleAttrValueName需要重置初始值？ A:传递的是地址
// 不能添加值为空或者重复过的属性值
    let {baseSaleAttrId,saleAttrValueName}= row;
    if((saleAttrValueName as string).trim()==''){
        ElMessage({
            type:'error',
            message:'Empty Input',
        })
        row.flag=false;
        return;
    }
    // console.log(row.spuSaleAttrValueList);
    let isHas=(row.spuSaleAttrValueList as Array<any>).find((e:any)=>{
        return e.saleAttrValueName==saleAttrValueName;
    });
    if(isHas){
        ElMessage({
            type:'error',
            message:'The Attr already exited',
        })
        row.flag=false;
        return;
    }
    row.spuSaleAttrValueList.push({
        baseSaleAttrId:parseInt(baseSaleAttrId),
        saleAttrValueName,
    });
    console.log('addNewTagInput',row);
    row.flag=false;
}
// 在父元素中，点击商品编辑的时候调用
const initEditSpuData=async(spuObj:any)=>{
    // console.log(spuObj);
    spuObjStore.value=spuObj;
    let {id} = spuObj;
    let result1=await reqBrandList();
    let result2=await reqSpuPicList(id);
    let result3=await reqBaseAttrList();
    let result4=await reqSpuSaleAttr(id);

    if(result1.code==200){;
        // console.log(result1.data);
        brandList.value=result1.data;
    }
    if(result2.code==200){    
        // 用map函数提取返回值当中的imgName和imgUrl
        spuPicList.value=result2.data.map((e:any)=>{
            return {
                name:e.imgName,
                url:e.imgUrl,
            }
        });
        console.log('spuPicList',spuPicList.value);
    }
    if(result3.code==200){    
        baseAttrList.value=result3.data
    }
    if(result4.code==200){    
        console.log(result4.data);
        spuSaleAttr.value=result4.data;
    }
}
//  在父元素中，点击商品添加的时候调用
const initAddSpuData=async(c3Id:any)=>{
    // 数据的初始化清空
    Object.assign(spuObjStore.value,{
        category3Id: '',
        description: '',
        id: 0,
        spuImageList: [],
        spuName: '',
        spuSaleAttrList: [],
        tmId: '',
    });
    spuObjStore.value.category3Id=c3Id;
    spuPicList.value=[];
    spuSaleAttr.value=[];
    saleAttr.value='';

    let result1=await reqBrandList();
    let result2=await reqBaseAttrList();
    if(result1.code==200){
        brandList.value=result1.data;
    };
    if(result2.code==200){    
        baseAttrList.value=result2.data;
    };
}
// 分页器模块
const handlePictureCardPreview=(imgObj:any)=>{
    dialogImageUrl.value=imgObj.url;
    dialogVisible.value=true;
}
const handleRemove=()=>{
}
let dialogVisible=ref(false);
let dialogImageUrl=ref<string>('')
// 文件上传需要带上token
// @ts-ignore
import useUserStore from '@/store/modules/user'
import { ElMessage } from 'element-plus';
// 获取用户相关的小仓库：获取仓库内部token，登录成功以后携带给服务器
const userStore = useUserStore()
const headers = {Token: userStore.token}
defineExpose({initEditSpuData,initAddSpuData});
</script>

<style scoped>
.spu-form-container{
    margin-top: 10px;
}
</style>