<template>
    <el-card shadow="always">
        <el-form class="top-form" style="display: flex;justify-content: space-between;align-items: center;">
            <el-form-item label="用户名:" >
                <el-input placeholder="please enter rolename" v-model="keyword"></el-input>
            </el-form-item>
            <el-form-item style="margin: 0 100px 0 0;">
                <el-button type="primary" size="default" round @click="search">Search Position</el-button>
                <el-button size="default" round @click="reset">Reset</el-button>
            </el-form-item>
        </el-form>
    </el-card>
    <el-card shadow="always" style="margin:10px 0;">
        <el-button type="primary" size="default" style="width: 143px;" @click="addRole" round v-has="`btn.Role.add`">ADD ROLE</el-button>
        <el-table border stripe style="margin: 15px 0;" tooltip-options="true" :data="tableData">
            <el-table-column label="NO" width="50px" type="index"></el-table-column>
            <el-table-column label="ID" width="50px" prop="id" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="USER NAME" prop="roleName"></el-table-column>
            <el-table-column label="CREATE TIME" prop="createTime" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="UPDATE TIME" prop="updateTime" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="OPERATE" width="300px" align="center">
                <template #="{row,$index}">
                    <el-button type="primary" size="small" @click="addPermission(row)" round v-has="`btn.Role.assgin`">Add Position</el-button>
                    <el-button type="warning" size="small" icon="Edit" @click="updateRole(row)" round v-has="`btn.Role.update`">EDIT</el-button>
                    <el-button type="danger" size="small" icon="Delete" @click="deleteRole(row)" round v-has="`btn.Role.remove`">DELETE</el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
            v-model:current-page="currentPage"
            v-model:page-size="pageSize"
            :page-sizes="[1, 2, 3, 4]"
            layout="prev, pager, next, jumper,->,total,sizes"
            :total="totalPage"
            :background="true"
            @size-change="sizeChange"
            @current-change="getRolePageList"
        />
    </el-card>
    <el-dialog v-model="dialogFormVisible" width="500" :title="roleId?'修改职位':'添加职位'">
        <el-form>
          <el-form-item label="Postion name">
            <el-input v-model="roleInfo" autocomplete="off" />
          </el-form-item>
        </el-form>
        <template #footer>
          <div class="dialog-footer">
            <el-button @click="dialogFormVisible = false">Cancel</el-button>
            <el-button type="primary" @click="comfilmSURole">
              Confirm
            </el-button>
          </div>
        </template>
    </el-dialog>
    <!-- 分配权限的抽屉界面 -->
    <el-drawer 
        title="分配权限"
        v-model="isdrawerVisible" 
        size="30%"
        :before-close="handleClose"
        show-close
        >
        <template #default>
            <el-form size="normal" label-width="130px">
                <el-tree
                    style="max-width: 600px"
                    :data="permissionList"
                    show-checkbox
                    node-key="id"
                    :default-expanded-keys="AllPermissionIdList"
                    :default-checked-keys="permissionFliterList"
                    :props="defaultProps"
                    ref="tree"
                />
            </el-form>
        </template>
        <template #footer>
            <el-button type="primary" size="default" @click="assginPermission">Comfirm</el-button>
            <el-button size="default" @click="isdrawerVisible=!isdrawerVisible">Cancel</el-button>
        </template>
    </el-drawer>
</template>
<script setup lang="ts">
import { ref } from 'vue';
// @ts-ignore
import {reqRolePageList,saveAndUpdateRole,reqAssignPermission,reqAcqPermission,reqRemovePos} from '@/api/acl/role/index'
// @ts-ignore
import type {RoleRecord,reqRoleResponse,PermissionTreeNode,PermissionListResponse} from '@/api/acl/role/type'
// @ts-ignore
import useLayOutSettingStore from '@/store/modules/setting'
import { ElMessage, ElMessageBox } from 'element-plus';
import { onMounted } from 'vue';
// pagination
let currentPage=ref(1)
let pageSize=ref(3)
let totalPage=ref(3)
// 顶部搜索输入框
let keyword=ref('')
// table展示的数据
let tableData = ref<RoleRecord[]>([])
// 添加，修改职位的对话框是否显示
let dialogFormVisible=ref(false)
// 收集修改或添加职位的内容
// 职位名称
let roleInfo=ref('')
// 职位ID/修改时后需携带,在修改权限菜单时也需要携带
let roleId=ref(0)
// 是否显示drawer
let isdrawerVisible=ref(false)
// 存储按钮的权限菜单
let permissionList=ref<PermissionTreeNode[]>([])
// 存储所选权限id的菜单
let permissionFliterList=ref<number[]>([])
let AllPermissionIdList=ref<number[]>([])
// 获得el-tree的树状结构
let tree=ref();

let settingStore=useLayOutSettingStore()
const sizeChange=()=>{
    currentPage.value=1
    getRolePageList()
}
const getRolePageList=async()=>{
    let result = await reqRolePageList<any,reqRoleResponse>(currentPage.value,pageSize.value,keyword.value);
    if(result.code==200){
        tableData.value = result.data.records
        totalPage.value = result.data.total
    }
}
// top searching modules
const search=()=>{
    currentPage.value=1;
    getRolePageList();
    // table refresh
    // keyword.value='';
}
const reset=()=>{
    keyword.value='';
    settingStore.is_refresh=!settingStore.is_refresh;
}
// 操作列
// ADD ROLE
const addRole=()=>{
    roleId.value=0;
    dialogFormVisible.value=true;
}
const updateRole=(obj:any)=>{
    // console.log('updateRole',obj);
    roleInfo.value=obj.roleName;
    roleId.value=obj.id;
    dialogFormVisible.value=true;
}
// 确认添加和修改Role Info
// 修改职位接口有问题
const comfilmSURole=async()=>{
    let result=await saveAndUpdateRole({role_id:roleId.value,roleName:roleInfo.value});
    // console.log(result);
    if(result.code==200){
        ElMessage({
            type: 'success',
            message: roleId.value?'修改职位成功':'添加职位成功',
        })
        dialogFormVisible.value=false;
        currentPage.value=roleId.value?currentPage.value:1;
        getRolePageList();
    }else{
        ElMessage({
            type: 'error',
            message: roleId.value?'修改职位失败':'添加职位失败',
        })
    }
}
const deleteRole=async(obj:RoleRecord)=>{
    let result=await reqRemovePos(obj.id);
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'Delete successfully'
        })
    }else{
        ElMessage({
            type:'error',
            message:'Fail to delete'
        })
    }
}
// 添加权限按钮
const addPermission=async(obj:any)=>{
    isdrawerVisible.value=true;
    roleId.value=obj.id;
    let result=await reqAcqPermission<any,PermissionListResponse>(obj.id);
    if(result.code==200){
        permissionList.value=result.data;
        // console.log('permissionList',permissionList.value);
        fliterPermission(permissionList.value);
        displayAllPermission(permissionList.value);
        // console.log(AllPermissionIdList.value);
    }
}
const handleClose = (done: () => void) => {
  ElMessageBox.confirm('Are you sure you want to close this?')
    .then(() => {
      done()
    })
    .catch(() => {
      // catch error
    })
}
// 权限树形结构的存储的数据
const defaultProps = {
  children: 'children',
  label: 'name',
}
// 把权限列表种选择中的（selectoion=true）筛选出来
const fliterPermission=(init:any)=>{
    init.forEach((e:any) => {
        if(e.select&&e.level==4){
            permissionFliterList.value.push(e.id);
        }
        if(e.children){
            fliterPermission(e.children);
        }
    });
}
const displayAllPermission=(init:any)=>{
    init.forEach((e:any)=>{
        AllPermissionIdList.value.push(e.id);
        if(e.children){
            displayAllPermission(e.children);
        }
    })
}

const assginPermission=async()=>{
    let CheckedNodesList=tree.value.getCheckedNodes().map((e:any)=>e.id);
    let getHalfCheckedNodesList=tree.value.getHalfCheckedNodes().map((e:any)=>e.id);
    console.log(CheckedNodesList,getHalfCheckedNodesList)
    let result=await reqAssignPermission<any,any>(roleId.value,CheckedNodesList.concat(getHalfCheckedNodesList));
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'修改权限成功',
        })
        isdrawerVisible.value=false;
        getRolePageList();
    }else{
        ElMessage({
            type:'error',
            message:'修改权限失败',
        })
    }
}
// table data
onMounted(()=>{
    getRolePageList();
})
</script>
<style lang="scss" scoped>
*{
    margin: 0;
}
</style>