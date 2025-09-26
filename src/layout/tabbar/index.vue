<template>
    <div class="tabbar">
        <div class="tabbar-left">
            <Breadcrumb/>
        </div>
        <div class="tabbar-right">
            <Setting/>
        </div>
    </div>
</template>

<script lang="ts" setup>
import Breadcrumb from './breadcrumb/index.vue'
import Setting from './setting/index.vue'
// import { provide,ref } from 'vue';

</script>
<style lang="scss" sc>
.tabbar{
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    // background-image: linear-gradient(to right,rgb(95, 128, 225),rgb(53, 206, 106),rgb(219, 140, 140));
    .tabbar-left{
        display: flex;
        align-items: center;
        margin-left: 20px;
    }
    .tabbar-right{
        display: flex;
        align-items: center;
        margin-right: 10px;
    }
}
</style>