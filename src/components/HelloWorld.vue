<script setup lang="ts">

defineProps<{ msg: string }>()

</script>

<template>
  <h1>{{ msg }}</h1>
  <Svglcon name="call"></Svglcon>
  
</template>

<style scoped>

</style>
