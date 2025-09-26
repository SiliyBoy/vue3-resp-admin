<template>
    <div class="logo" >
        <img :src="setting.logo" alt="">
        <p style="margin-left: 10px;" v-show="!foldSettingStore.fold">{{ setting.title }}</p>
    </div>
</template>
<script setup lang="ts">
// 引入设置标题与logo的配置文件
import setting from '../../setting';
// @ts-ignore
// 引入页面折叠状态的仓库
import useLayOutSettingStore from '@/store/modules/setting';
let foldSettingStore = useLayOutSettingStore()


</script>
<style lang="scss">
.logo{
    height: $base-menu-logo-height;
    width:100%;
    color: black;
    font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
    font-size: 20px;
    align-items: center;
    display: flex;
    padding: 10px;
    img{
        width: 50px;
        height: 50px;
    }
}
</style>