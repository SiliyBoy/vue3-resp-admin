<!-- 品牌管理 -->
<template>
  <el-card class="box-card">
    <!-- <p v-for="o in 4" :key="o" class="text item">{{ 'List item ' + o }}</p> -->
     <el-button type="primary" size="default" icon="Plus" @click="addNewBrand" v-has="`btn.Trademark.add`">添加品牌</el-button>
     <!-- el-table:table -->
     <el-table style="margin:20px 0px" border :data="trademarkArr">
        <el-table-column label="序号" width="80px" align="center" type="index"></el-table-column>
        <el-table-column label="品牌名称">
          <template #="{row,$index}">
            <pre style="color: royalblue; font-weight: bold;">{{ row.tmName }}</pre>
          </template>
        </el-table-column>
        <el-table-column label="LOGO">
          <template #="{row,$index}">
            <img :src="row.logoUrl" alt="" width="35px" height="35px"></img>
          </template>
        </el-table-column>
        <el-table-column label="品牌操作">
          <template #="{row,$index}">
              <el-button icon="Edit" size="small" type="warning" @click="updateTradeMark(row)" v-has="`btn.Trademark.update`"/>
              <!-- 气泡确认框组件 -->
                <el-popconfirm title="Are you sure to delete this?" icon="Delete" width="249px" @confirm="deleteTradeMark(row.id)" v-has="`btn.Trademark.remove`">
                  <template #reference>
                    <el-button icon="Delete" size="small" type="danger"  margin="10px 0px"/>  
                  </template>
                </el-popconfirm>
          </template>
        </el-table-column>
     </el-table>

     <!-- current-page为目前的页数 page-size一页展示数据的条数 page-sizes用于设置下拉菜单的条数 background用于设置分页器按钮的背景颜色 
          layout设置六个子组件的位置分布    -->
    <el-pagination
      v-model:current-page="pageNo"
      v-model:page-size="limit"
      :page-sizes="[1,2,3]"
      :background="true"
      layout=" prev, pager, next, jumper,->,total, sizes,"
      :total="total"
      @current-change="getHasTrademark" 
      @size-change="sizeChange" 
    />
    <!-- @current-change为触发函数提供的参数对 getHasTrademark的pager参数进行覆盖 -->
    <!-- 未对getHasTrademark的pager参数进行覆盖的@size-change事件则会被覆盖，触发事件就会请求pager one的数据 -->
    <el-dialog v-model="dialogFormVisible" :title="trademarkParams.id? '修改品牌':'添加品牌'" width="500">
        <el-form :model="trademarkParams" :rules="rules" ref="refForms">
          <el-form-item label="Brand" label-width="80px" prop="tmName">
            <el-input v-model="trademarkParams.tmName" placeholder="please enter the brand name"></el-input>
          </el-form-item>
          <el-form-item label="LOGO" label-width="80px" prop="logoUrl">
            <!-- action把图片上传到指定的url /before-upload：钩子，可用来对图片进行约束 -->
              <el-upload
                class="avatar-uploader"
                action="/api/admin/product/fileUpload"
                :show-file-list="false"
                :on-success="handleAvatarSuccess"
                :before-upload="beforeAvatarUpload"
                :headers="headers"
              >
                <img v-if="trademarkParams.logoUrl" :src="trademarkParams.logoUrl" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
              </el-upload>
          </el-form-item>
        </el-form>
      <template #footer>
          <el-button @click="cancel">Cancel</el-button>
          <el-button type="primary" @click="confirm">confirm</el-button>
      </template>
    </el-dialog>
  </el-card>
</template>
<script setup lang="ts">
import { onMounted, reactive, ref,nextTick } from "vue";
// @ts-ignore
import {reqHasTrademark,reqAddOrUpdateTrademark,reqDeleteTrademark} from "@/api/product/trademark/index"
// @ts-ignore
import type {TradeMarkResponseData,records,TradeMark} from '@/api/product/trademark/type'
// 引入用户相关的仓库
// @ts-ignore
import useUserStore from '@/store/modules/user'
import { ElMessage } from "element-plus";
let pageNo=ref<number>(1)
let limit=ref<number>(2)
let total=ref<number>()
// 获取表单组件的实例
let refForms=ref()
// 服务器返回的品牌数组？
let trademarkArr=ref([])
import type { UploadProps } from 'element-plus'
// 定义收集新增品牌数据
let trademarkParams:TradeMark=reactive({
  tmName:'',
  logoUrl:''
})
// el-upload 上传 http 请求头，携带 Token 
// 获取用户相关的小仓库：获取仓库内部token，登录成功以后携带给服务器
const userStore = useUserStore()
const headers = {Token: userStore.token}
// 是否展示dialog
let dialogFormVisible=ref(false)
// 获取品牌分页列表
const getHasTrademark:TradeMarkResponseData=async(pager=1)=>{
    pageNo.value=pager
    let result:records =await reqHasTrademark(pageNo.value,limit.value);
    if(result.code==200){
      // 一共有多少条品牌的信息
      total.value=result.data.total;
      // 该页所有的品牌的信息
      trademarkArr.value=result.data.records;
    }
}
onMounted(()=>{
  getHasTrademark();
})
// 页面元素个数发生变化时，触发事件
const sizeChange=()=>{
  getHasTrademark()
}
const addNewBrand=()=>{
  dialogFormVisible.value=true
  delete trademarkParams.id;
  trademarkParams.tmName='';
  trademarkParams.logoUrl='';
  // 清除错误提示校验提示信息
  nextTick(()=>{
    refForms.value.clearValidate('logoUrl');
    refForms.value.clearValidate('tmName');
    })
}
// 上传图片之前的处理函数
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
  if (rawFile.type == 'image/jeg' || rawFile.type == 'image/gif'|| rawFile.type == 'image/png') {
    ElMessage.error('Avatar picture must be JPG,GIF,PNG format!')
    return false
  }else if (rawFile.size / 1024 / 1024 > 9) {
    ElMessage.error('Avatar picture size can not exceed 4MB!')
    return false
  } 
  return true
}
// 上传图片之前的处理函数
const handleAvatarSuccess: UploadProps['onSuccess'] = (response) => {
  // 拿到上传后图片在服务器的地址
  trademarkParams.logoUrl = response.data;
  refForms.value.clearValidate('logoUrl');
}
const cancel=()=>{
    dialogFormVisible.value=false
}
const confirm=async()=>{
  // 对整个表单的值进行校验,返回的是一个promise对象
  await refForms.value.validate();
  // 发起更新或添加请求
  let result = await reqAddOrUpdateTrademark(trademarkParams)
  if(result.code==200){
    dialogFormVisible.value=false
    ElMessage({
      type:'success',
      message:trademarkParams.id?'success to edit the brand':'success to add a new brand'
    })
    getHasTrademark();
  }else{
    ElMessage({
      type:'error',
      message:trademarkParams.id?'fail to edit the brand':'fail to add a new brand'
    })
    dialogFormVisible.value=false
  }
}
// 对品牌进行编辑
const updateTradeMark=(row:TradeMark)=>{
  dialogFormVisible.value=true
  Object.assign(trademarkParams,row)
  nextTick(()=>{
    refForms.value.clearValidate('logoUrl');
    refForms.value.clearValidate('tmName');
  })
}
// 删除品牌
const deleteTradeMark=async(id:number)=>{
  let result=await reqDeleteTrademark(id);
  console.log(result)
  if(result.code == 200){
    ElMessage({
      type:'success',
      message:'The brand have successfully deleted'
    })
    getHasTrademark(trademarkArr.value.length>1?pageNo.value:pageNo.value-1)
  }else{
    ElMessage({
      type:'error',
      message:'The brand fail to delete'
    })
  }
}
// tmName的验证规则
const validatortmName = (rules: any, value: string, callback: any) => {
  // 处理 undefined/null 和空字符串的情况
  if (!value || value.trim().length < 2) {
    callback(new Error('Must be at least two characters'));
  } else {
    callback();
  }
};
// logoUrl的验证规则
const validatorlogoUrl=(rules:any,value:any,callback:any)=>{
  // value怎么会是图片的url呢
    if(value){
      callback()
    }else{
      callback(new Error('Must add a picture'))
    }
}
// 表单验证的配置
const rules={
  tmName:[
    { required: true, trigger:'change',validator:validatortmName },
    // { validator: validatortmName, trigger: 'change' },
  ],
  logoUrl:[
    {required:true,validator:validatorlogoUrl},
  ]
}
</script>
<style scoped>
.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>