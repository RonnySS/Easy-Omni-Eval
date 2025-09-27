<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()
function goEvals() {
  router.push('/evals')
}
</script>

<template>
  <div style="padding: 24px">
    <a-button type="primary" @click="goEvals">跳转到评估页</a-button>
  </div>
</template>


