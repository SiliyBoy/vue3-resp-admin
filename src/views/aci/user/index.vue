<template>
    <el-card shadow="always">
        <el-form class="top-form">
            <el-form-item label="用户名:" >
                <el-input placeholder="please enter username" v-model="keyword"></el-input>
            </el-form-item>
            <el-form-item style="margin: 0 100px 0 0;">
                <el-button type="primary" size="default" round @click="search">Search</el-button>
                <el-button size="default" round @click="reset">Reset</el-button>
            </el-form-item>
        </el-form>
    </el-card>
    <el-card shadow="always" style="margin:10px 0;">
        <el-button type="primary" size="default" style="width: 143px;" @click="addUser" round v-has="`btn.User.add`">ADD USER</el-button>
        <el-button size="default" @click="batchDelete" round>BATCH ROMOVE</el-button>
        <el-table border stripe style="margin: 15px 0;" :data="userList" tooltip-options="true" @selection-change="batchChange">
            <el-table-column type="selection"></el-table-column>
            <el-table-column label="NO" width="50px" type="index"></el-table-column>
            <el-table-column label="ID" width="50px" prop="id" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="USER NAME" prop="name"></el-table-column>
            <el-table-column label="NAME" prop="username"></el-table-column>
            <el-table-column label="USER ROLE" prop="roleName"></el-table-column>
            <el-table-column label="CREATE TIME" prop="createTime" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="UPDATE TIME" prop="updateTime" :show-overflow-tooltip="true"></el-table-column>
            <el-table-column label="OPERATE" width="300px" align="center">
                <template #="{row,$index}">
                    <el-button type="primary" size="small" @click="assignRole(row)" round v-has="`btn.User.assgin`">Add Position</el-button>
                    <el-button type="warning" size="small" icon="Edit" @click="editUser(row)" round v-has="`btn.User.update`">EDIT</el-button>
                    <el-button type="danger" size="small" icon="Delete" @click="deleteUser(row)" round v-has="`btn.User.remove`">DELETE</el-button>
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
            @current-change="getUerPageList"
        />
        <!-- 添加修改用户的el-drawer -->
        <el-drawer 
        :title="addAndEditUserParams.id?'Updata User':'Add User'" 
        v-model="visible" 
        size="30%"
        :before-close="handleClose"
        show-close
        >
            <div style="display: flex;flex-direction: column;height: 100%;padding: 20px;">
                    <div style="flex-grow: 1;">
                        <el-form :model="addAndEditUserParams" ref="userForm" :rules="rules" label-width="80px" size="normal">
                            <el-form-item label="Username" style="margin: 20px 0;" prop="username">
                                <el-input v-model="addAndEditUserParams.username"></el-input>
                            </el-form-item>
                            <el-form-item label="Name" style="margin: 20px 0;" prop="name">
                                <el-input v-model="addAndEditUserParams.name"></el-input>
                            </el-form-item>                
                            <el-form-item label="Password" style="margin: 20px 0;" prop="password" v-if="!addAndEditUserParams.id">
                                <el-input v-model="addAndEditUserParams.password" ></el-input>
                            </el-form-item>
                        </el-form>
                    </div>
                <!-- 如何让两个按钮移动到水平右侧 flex布局，flex-grow的应用 -->
                    <div style="display: flex; justify-content: flex-end;">
                        <el-button @click="cancelForm" round>Cancel</el-button>
                        <el-button type="primary" @click="submitForm" round>Submit</el-button>
                    </div>
            </div>
        </el-drawer>
        <!-- 分配用户管理的el-drawer -->
        <el-drawer 
        :title="addAndEditUserParams.id?'Updata User':'Add User'"
        v-model="visibleDIS" 
        size="30%"
        :before-close="handleClose"
        show-close
        >
        <template #default>
            <el-form size="normal" label-width="130px">
                <el-form-item label="USERNAME" disabled>
                    <el-input v-model="username_watch_only" disabled></el-input>
                </el-form-item>
                <el-form-item label="POSITION LIST" style="margin: 10px 0;">
                    <el-checkbox
                      v-model="checkAll"
                      :indeterminate="isIndeterminate"
                      @change="handleCheckAllChange"
                    >
                      Check all
                    </el-checkbox>
                    <el-checkbox-group
                      v-model="checkPositionList"
                      @change="handleCheckedPosChange"
                    >
                        <el-checkbox v-for="p in AllPositionList" :key="p.id" :label="p" :value="p" style="margin: 10px" size="large">
                            {{ p.roleName }}
                        </el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
            </el-form>
        </template>
        <template #footer>
            <el-button type="primary" size="default" @click="assginPosition">Comfirm</el-button>
            <el-button size="default" @click="visibleDIS=!visibleDIS">Cancel</el-button>
        </template>
        </el-drawer>
    </el-card>
</template>
<script setup lang="ts">
// @ts-ignore
import {reqUserPageList,addAndUpdateUser,reqAssginRole,reqALLRole,reqDeleteUser,reqDeleteSetUser} from '@/api/acl/position/index';
// @ts-ignore
import type {Role,RoleResponseData,AllRoleApiResponse} from '@/api/acl/position/type';
import { ElMessage, ElMessageBox } from 'element-plus';
import { ref,onMounted, reactive, nextTick } from 'vue';
// @ts-ignore
import type {userRecords,getUserResponse,User} from '@/api/aci/position/index';
// @ts-ignore
import useLayOutSettingStore from '@/store/modules/setting';
// add user
let visible=ref(false);
let userForm=ref();
let addAndEditUserParams=reactive<User>({
    id:0,
    username:'',
    name:'',
    password:'',
})
// 分页器组件
let currentPage=ref(1);
let pageSize=ref(3);
let totalPage=ref();
let userList=ref<userRecords>([]);
const sizeChange=()=>{
    currentPage.value=1;
    getUerPageList();
}
// 获取所有用户的列表
const getUerPageList=async()=>{
    let result=await reqUserPageList<any,getUserResponse>(currentPage.value,pageSize.value,keyword.value);
    if(result.code==200){
        // console.log(result.data);
        userList.value=result.data.records;
        totalPage.value=result.data.total;
    }
}
const addUser=async()=>{
    // 初始化
    visible.value=true;
    Object.assign(addAndEditUserParams,{username:'',password:'',name:'',id:0});
    nextTick(()=>{
        userForm.value.clearValidate();
    })
}
const editUser=(row:User)=>{
    // 初始化
    visible.value=true;
    Object.assign(addAndEditUserParams,row);
    console.log('editUser',userForm.value);
    nextTick(()=>{
     userForm.value.clearValidate();
    })
}
// 单个删除
const deleteUser=async(obj:User)=>{
    let result=await reqDeleteUser(obj.id);
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'Delete successfully',
        })
        currentPage.value=pageSize.value>1?currentPage.value:currentPage.value-1;
        getUerPageList();
    }else{
        ElMessage({
            type:'error',
            message:'Fail to delete',
        })
    }
}
let batchDeleteList:any=[];
// 批量删除
const batchChange=(objList:any)=>{
    batchDeleteList=objList;
}
const batchDelete=()=>{
    let result=reqDeleteSetUser({idList:batchDeleteList.map((e:any)=>e.id)});
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'批量删除成功',
        })
    }else{
        ElMessage({
            type:'error',
            message:'批量删除失败',
        })
    }
}
// validator
const userNameValidator=(rule: any, value: any, callback: any)=>{
    console.log(value);
    if(value.trim().length<4){
        callback(new Error('长度不能小于四'));
    }else{
        callback();
    }
}   
const psdValidator=(rule: any, value: any, callback: any)=>{
    console.log(value);
    if(value.trim().length<6){
        callback(new Error('长度不能小于六'));
    }else{
        callback();
    }
}
const nameValidator=(rule: any, value: any, callback: any)=>{
    if(value.trim().length<6){
        callback(new Error('长度不能小于六'));
    }else{
        callback();
    }
}
let rules=reactive({
    username:[{required:true,trigger:'blur',validator:userNameValidator}],
    name:[{required:true,trigger:'blur',validator:nameValidator}],
    password:[{required:true,trigger:'blur',validator:psdValidator}],
})
// 关键字搜索
let keyword=ref('');
const search=async()=>{
    currentPage.value=1;
    getUerPageList();
    // keyword.value='';
}
// 重置
let settingStore=useLayOutSettingStore();
const reset=()=>{
    settingStore.is_refresh=!settingStore.is_refresh;
}

// 分配角色用户el-drawer组件
let username_watch_only=ref('');
let visibleDIS=ref(false);
// 存储reqALLRole返回的数据
// 1.存储的职位列表
let checkPositionList=ref<Role[]>([]); 
// 2，全部职位列表
let AllPositionList=ref<Role[]>([]); 
// 为用户分配职位
const assignRole=async(obj:User)=>{
// 初始化
    Object.assign(addAndEditUserParams,obj);
    username_watch_only.value=obj.username;
    let result=await reqALLRole<any,AllRoleApiResponse>(obj.id);
    if(result.code==200){
        AllPositionList.value=result.data.allRolesList;
        checkPositionList.value=result.data.assignRoles;
    }
    visibleDIS.value=true;
    // console.log('checkPositionList',checkPositionList.value);
}
const assginPosition=async()=>{
    let checkPositionIDList=checkPositionList.value.map((e:any)=>e.id);
    console.log('userId',addAndEditUserParams.id);
    let result=await reqAssginRole({userId:addAndEditUserParams.id,roleIdList:checkPositionIDList});
    if(result.code==200){
        ElMessage({
            type:'success',
            message:'Assign Successfully',
        })
        visibleDIS.value=!visibleDIS.value;
        getUerPageList();
    }
    
}
// checkbox组件
let checkAll=ref(false);
// 全选复选框的样式
let isIndeterminate=ref(false);
const handleCheckAllChange = (val: boolean) => {
  checkPositionList.value = val ? AllPositionList.value : [];
  isIndeterminate.value = false;
}
const handleCheckedPosChange = (value: Role[]) => {
  const checkedCount = value.length;
  checkAll.value = checkedCount === AllPositionList.value.length;
  isIndeterminate.value = checkedCount > 0 && checkedCount < AllPositionList.value.length;
}

// 添加，更新el-drawer组件
const handleClose = (done: () => void) => {
  ElMessageBox.confirm('Are you sure you want to close this?')
    .then(() => {
      done()
    })
    .catch(() => {
      // catch error
    })
}
const cancelForm=()=>{
    visible.value=false;
}
const submitForm=async()=>{
    await userForm.value.validate();
    visible.value=false;
    let result=await addAndUpdateUser<any,any>(addAndEditUserParams);
    if(result.code==200){
        ElMessage({
            type:'success',
            message:addAndEditUserParams.id?'Update successfully':'Add successfully'
        })
        getUerPageList();
        window.location.reload();
    }else{
        ElMessage({
            type:'error',
            message:addAndEditUserParams.id?'Fail to update':'Fail to add',
        })
    }
}
onMounted(()=>{
    getUerPageList();
}) 
</script>
<style lang="css" scoped>
*{
    margin: 0;
    box-sizing: border-box;
}
.top-form{
    display:flex;
    justify-content: space-between;
    align-items: center;
}
</style>