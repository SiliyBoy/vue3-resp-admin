<template>
    <!-- 路由组件出口的位置  并把显示的组件注入进来-->
    <router-view v-slot="{Component}">
        <!-- 过渡动画的添加方法 -->
        <transition name="fade">
            <!-- 渲染layout一级组件的子路由 -->
            <component :is="Component" v-if="flag" />
        </transition>
    </router-view>
</template>
<script lang="ts" setup>
// @ts-ignore
    import useLayOutSettingStore from '@/store/modules/setting.ts'
    import { watch,ref,nextTick } from 'vue';
    const layOutSettingStore=useLayOutSettingStore()
    let flag=ref(true);
    // 如果is_refresh状态发生变化，说明用户点击了刷新按钮
    watch(()=>layOutSettingStore.is_refresh,()=>{
        flag.value=false;
        // 不用nextTick的话，监测不到flag.value的变化
        nextTick(()=>{
            flag.value=true;
        })
    })
</script>
<style lang="scss" scoped>
.fade-enter-from{
    opacity: 0;
}
.fade-enter-active{
    transition: all 1s;
}

</style>