<script setup lang="ts">
import { RouterView } from 'vue-router'
import CustomCursor from './components/CustomCursor.vue'
import IntroOverlay from './components/IntroOverlay.vue'
import ScrollProgress from './components/ScrollProgress.vue'
</script>

<template>
  <a class="skip-link" href="#main">跳到主要内容</a>
  <div class="grain" aria-hidden="true" />
  <div class="vignette" aria-hidden="true" />
  <ScrollProgress />
  <CustomCursor />
  <IntroOverlay />
  <RouterView />
</template>
