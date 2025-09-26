<template>
<div class="container">
    <el-card shadow="always" :body-style="{}" >
        <div class="card">
            <div class="left">
                <img :src="setting.logo" style="width: 150px;height: 150px; border-radius: 50%;"></img>
            </div>
            <div class="right">
                {{ getTime() }}
                {{ userStore.username }}
            </div>
        </div>
    </el-card> 
</div> 
</template>
<script setup lang="ts">
// @ts-ignore
import useUserStore from '@/store/modules/user.ts'
// @ts-ignore
import setting from '@/setting';
// @ts-ignore
import {getTime} from '@/utils/getTime'
let userStore=useUserStore();
</script>
<style lang="scss" scoped>
*{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}
.container{
    background: repeating-linear-gradient(
     45deg,
     #faebd7,
     #faebd7 10px,
     white 10px,
     white 20px
    );
    min-height: 100vh;
    width: 100%;
}
.card{
    display: flex;
    align-items: center;
    background-color: #faebd7;
    color: royalblue;
    padding: 10px;
    .left{
        margin-right: 20px;
    }
    .right{
        font-size: 40px;
        font-family: "zantrokeregular", serif;
        font-weight: bold;
    }
}
</style>