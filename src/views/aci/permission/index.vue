<template>
    <el-card>
        <el-table
        :data="allPermissionList"
        :tree-props="treeProps"
        row-key="id"
        border
        >     
          <el-table-column label="Name" prop="name"/>
          <el-table-column label="Permission" prop="code"/>
          <el-table-column label="Modify Time" />
          <el-table-column label="Operation">
            <template #="{row,$index}">
              <el-button type="primary" size="small" @click="addMenu(row)" :disabled="row.level==4?true:false">{{ row.level==3?'添加功能':'添加菜单' }}</el-button>
              <el-button type="warning" size="small" @click="updateMenu(row)" :disabled="row.level==1?true:false">编辑菜单</el-button>
                <el-popconfirm title="Are you sure to delete this?" @confirm="deleteMenu(row)" width="220px">
                  <template #reference>
                    <el-button type="danger" size="small" :disabled="row.level==1?true:false">删除菜单</el-button>
                  </template>
                </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
    </el-card>
    <el-dialog
    v-model="dialogVisible"
    class="custom-transition-dialog"
    :title="menuParams.id?'修改菜单':'添加菜单'"
    width="30%"
    >
      <el-form label-width="100px">
        <el-form-item label="Name">
          <el-input v-model="menuParams.name" placeholder="Please enter the Name" size="normal" clearable @change=""></el-input>
        </el-form-item>
        <el-form-item label="Permission">
          <el-input v-model="menuParams.code" placeholder="Please enter the Permission" size="normal" clearable @change=""></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="confirm">
          Confirm
        </el-button>
      </template>
    </el-dialog>
</template>
<script setup lang="ts">
import { reactive, ref,onMounted } from 'vue';
// @ts-ignore
import {reqAllPermissionList,reqSaveAndUpdateMenu,reqDelteMenu} from '@/api/acl/permission/index'
// @ts-ignore
import type {MenuItem,PermissionMenuResponse,SUMenuParams} from '@/api/acl/permission/type'
import { ElMessage } from 'element-plus';
// 存储getAllPermissionList的数据
let allPermissionList=ref<MenuItem[]>([]);
// 修改和添加的dialog
let dialogVisible=ref(false);
let menuParams=reactive<SUMenuParams>({
  // 修改时，菜单的唯一标识符
    id: 0,
  // 权限值得名字，与路由相匹配
    code: '',
  // 菜单的等级
    level: 0,
  // 菜单名称
    name: '',
  // 
    pid: 0,
})
const treeProps = reactive({
  checkStrictly: false,
})
const getAllPermissionList=async()=>{
  const result=await reqAllPermissionList<any,PermissionMenuResponse>()
  if(result.code==200){
    // console.log(result.data)
    allPermissionList.value=result.data
  }
}
const addMenu=(obj:MenuItem)=>{
  // console.log(obj)
  Object.assign(menuParams,{ id: 0, code: '', level: obj.level, name: '', pid: obj.id,})
  dialogVisible.value=true;
} 
const updateMenu=(obj:MenuItem)=>{
  Object.assign(menuParams,obj)
  dialogVisible.value=true;
}
const confirm=async()=>{
  let result=await reqSaveAndUpdateMenu(menuParams)
  if(result.code){
    ElMessage({
      type:'success',
      message:menuParams.id?'Update successfully':'Add successfully'
    })
    dialogVisible.value=false;
    getAllPermissionList();
  }else{
    ElMessage({
      type:'error',
      message:menuParams.id?'Fail to update':'Fail to add'
    })
  }
}
// 删除菜单
const deleteMenu=async(obj:MenuItem)=>{
  console.log(obj)
  let result=await reqDelteMenu(obj.id)
  if(result.code==200){
    ElMessage({
      type:'success',
      message:'Delete successfully'
    })
    // getAllPermissionList();
  }
}
onMounted(()=>{
  getAllPermissionList();
})
</script>
<style lang="sass">
</style>