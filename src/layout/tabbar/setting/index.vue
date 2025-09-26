<template>
    <el-button icon="FullScreen" circle @click="fullScreen"></el-button>
    <el-button icon="Refresh" circle @click="updRefresh"></el-button>
    <el-popover
      class="box-item"
      title="Setting"
      placement="bottom"
      trigger="click"
      :predefine="predefineColors"
    >
      <template #reference>
        <el-button icon="Setting" circle ></el-button>
      </template>
      <div>
        <el-form ref="form":inline="false" size="normal">
          <el-form-item label="Theme Color">
            <el-color-picker v-model="color" :teleported="false" @change="setColor"/>
          </el-form-item>
          <el-form-item label="Dark Model">
            <el-switch
              v-model="isDark"
              active-action-icon="Moon"
              inactive-action-icon="Sunny"
              @change="changeDark"
            />
          </el-form-item>
        </el-form>
      </div>
    </el-popover>
    <img :src="setting.logo" alt="" style="width:28px;height:28x; margin: 0 15px;">
    <el-dropdown>
          <span class="el-dropdown-link">
              {{ userStore.username }}
          <el-icon class="el-icon--right">
          <arrow-down />
        </el-icon>
      </span>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="loginOut">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
</template>
<script lang="ts" setup>
// @ts-ignore
// 拿到logo图片
import setting from '@/setting';
// @ts-ignore
// 拿到刷新状态
import useLayOutSettingStore from '@/store/modules/setting.ts'
import useUserStore from '../../../store/modules/user';
import { useRoute,useRouter } from 'vue-router';
import { ref } from 'vue';
const layOutSettingStore = useLayOutSettingStore()
let userStore=useUserStore()
let $Route=useRoute()
let $Router=useRouter()
const color = ref('rgba(19, 206, 102, 0.8)')
const isDark = ref(false)
// 设置更新按钮
const updRefresh=()=>{
  layOutSettingStore.is_refresh=!layOutSettingStore.is_refresh
}
// 设置全屏模式
const fullScreen=()=>{
  let full=document.fullscreenElement;
  if(full){
    document.exitFullscreen();
  }else{
    document.documentElement.requestFullscreen();
  }
}
// 设置退出登录的逻辑
const loginOut=async ()=>{
  // 向服务器发送退出登录的信息，清除token
  // 跳转路由到上个操作界面
  await userStore.loginOut()
  // 绑上退出前操作页面的路由
  $Router.push({path:'/login',query:{redirect:$Route.path}})
}
// 暗黑模式的设定
const changeDark=()=>{
    let html=document.documentElement
    html.className=isDark.value?'dark':''
}
// 设置按钮主题颜色
const setColor=()=>{
  // document.documentElement 是全局变量时
  const el = document.documentElement
  // const el = document.getElementById('xxx')
  // 设置 css 变量
  el.style.setProperty('--el-color-primary', color.value)
  el.style.setProperty('--el-color-danger', color.value)
  el.style.setProperty('--el-color-warning', color.value)
}
const predefineColors = [
  '#ff4500',
  '#ff8c00',
  '#ffd700',
  '#90ee90',
  '#00ced1',
  '#1e90ff',
  '#c71585',
  'rgba(255, 69, 0, 0.68)',
  'rgb(255, 120, 0)',
  'hsv(51, 100, 98)',
  'hsva(120, 40, 94, 0.5)',
  'hsl(181, 100%, 37%)',
  'hsla(209, 100%, 56%, 0.73)',
  '#c7158577',
]
</script>
<style scoped>
 .el-dropdown-link{
  cursor: pointer;
}

</style>