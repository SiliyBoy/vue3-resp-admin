<script setup lang="ts">
// import HelloWorld from './components/HelloWorld.vue'
// import { Plus,Edit,Delete } from '@element-plus/icons-vue';
// onMounted(()=>{
//   reqLogin({username:'admin',password:'11111'})
// })
</script>

<template>
  <!-- 使用全局模板 -->
  <!-- <div>
    <Svglcon name="call" color="skyblue"></Svglcon>
    <Pagination/>
  </div> -->
  <div>
    <router-view></router-view>
  </div>

</template>

<style scoped lang="scss">
</style>
