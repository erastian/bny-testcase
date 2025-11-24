<script setup lang="ts">
import BackgroundLayer from './components/BackgroundLayer.vue';
import { provide, ref } from 'vue';
import Header from '@/components/Header.vue';
import GameModule from '@/components/GameModule.vue';
import WinFrame from '@/components/WinFrame.vue';

const containerRef = ref<HTMLElement | null>(null);
const showWinFrame = ref(false);

const triggerWinFrame = () => {
  setTimeout(() => {
    showWinFrame.value = true;
  }, 3000);
};

const hideWinFrame = () => {
  showWinFrame.value = false;
};

provide('triggerWinFrame', triggerWinFrame);
provide('hideWinFrame', hideWinFrame);
</script>

<template>
  <div class="container" ref="containerRef">
    <div class="content">
      <Header/>
      <GameModule/>
    </div>

    <BackgroundLayer :container="containerRef"/>
    <WinFrame v-if="showWinFrame"/>
    <div class="container-handle"></div>
  </div>
</template>

<style scoped>
.container {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 415px;
  height: 100svh;
  max-height: 910px;
  min-height: 667px;
  min-width: 405px;
  max-width: 1200px;
  overflow: hidden;
  resize: both;
  border: 1px solid #ccc;
  background: transparent;

  .container-handle {
    position: absolute;
    width: 20px;
    height: 20px;
    right: 0;
    bottom: 0;
    background: transparent;
    cursor: nwse-resize;
    z-index: 4;
  }

  .content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    flex-direction: column;
  }
}

</style>
