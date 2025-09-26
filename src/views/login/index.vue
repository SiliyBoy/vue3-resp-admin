<template>
    <div class="login_container">
        <el-row>
            <el-col :span="12" :xs="24">
                <div class="login_form">
                    <el-form :model="loginForm" :rules="rules" ref="loginForms">
                        <el-card shadow="always" style="border-radius: 20px;" :body-style="{ padding: '20px',backgroundColor: cardBgColor}">
                            <div class="hello">
                                <h1>Hello</h1>
                            </div>
                            <h2>品牌管理系统</h2>
                            <el-form-item prop="username">
                                <!-- pre-fix不生效问题 -->
                                <el-input v-model="loginForm.username"></el-input>
                            </el-form-item>
                            <el-form-item prop="password">
                                <el-input type="password" v-model="loginForm.password" show-password></el-input>
                            </el-form-item>
                            <el-form>
                                <el-form-item>
                                    <el-button type="primary" size="default" style="width: 100%;" @click="login" :loading="loading">登录</el-button>
                                </el-form-item>
                            </el-form>
                        </el-card>
                    </el-form>
                </div>
            </el-col>
            <el-col :span="12":xs="0"></el-col>
        </el-row>
    </div>
</template>
<script setup lang="ts" scope>
// import { User,Lock } from '@element-plus/icons-vue';
import {  reactive,ref } from 'vue';
import useUserStore from '../../store/modules/user';
import { useRouter,useRoute } from 'vue-router';
import { ElNotification } from 'element-plus';
let userStore=useUserStore();
let loginForm=reactive({username:'admin',password:'111111'})
let loading=ref(false)

let $router=useRouter()
let $route=useRoute()
let loginForms=ref()
let cardBgColor=ref('#fff');
// let login_bc=ref()

const login=async()=> {
    // 保证表单所以数据校验通过再发起请求
    cardBgColor.value = 'rgba(255, 255, 255, 0)';
    console.log('loading...')
    await loginForms.value.validate()
    // 按钮的加载动画
    loading.value=true
    // 通知仓库发登录请求
    // 成功则跳转页面
    // 失败则提示错误信息
    try{
        await userStore.userLogin(loginForm);
        // 登录成功则跳转路由
        let redirect:any=$route.query.redirect;
        $router.push({path:redirect||'/'})
        window.location.reload()
        ElNotification({
            type:'success',
            message:'Login successfully',
        })
        loading.value=false
    }catch(error){
        ElNotification({
            type:'error',
            message:'Fail to login',
        })
        loading.value=false
    };
}
const rules = {
    username:[
        // require表示必须要校验
        {require:true,min:5,max:10,message:'用户长度必须大于五位，小于十位',trigger:'change'}
    ],
    password:[
        {require:true,min:5,max:10,message:'密码长度必须大于五位，小于十位',trigger:'change'}
    ]
}
</script>
<style scoped lang="scss">
*{
    box-sizing: border-box;
    // margin: 0;
}
.login_container{
    overflow: hidden;
    width: 100vw;
    height: 100vh;
    background:url('@/assets/images/background.jpg') no-repeat;
    background-size: cover;
}
.login_form{
    // 为什么要设置为relative
    position: relative;
    width: 70%;
    top:15vh;
    margin-left: 10vw;
    .hello{
        margin-left: 13.5vw;     
    }
    h1{
        color:royalblue;
        font-size: 40px;
        font-weight: bold;
    }
    h2{
        color: royalblue;
        font-size: 20px;
        font-style: italic;
        margin: 20px 0px;
    }
}
</style>