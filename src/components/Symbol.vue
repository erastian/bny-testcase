<script setup lang="ts">
import { symbols } from '@/shared/symbols.ts';
import { nextTick, ref, watch } from 'vue';
import gsap from 'gsap';

const props = defineProps<{
  win?: boolean,
  symId: string,
}>()

const symbolRef = ref<HTMLElement | null>(null);

const getSymbolLink = (symId: string): string => {
  const symbol = symbols.find(s => s.id === symId);
  return symbol ? symbol.link : '';
};

watch(() => props.win, async (newVal) => {
  if (newVal && symbolRef.value) {
    await nextTick(); // ждем рендер

    // Анимируем рамку и scale
    gsap.fromTo(symbolRef.value,
      { scale: 1, borderColor: 'transparent', filter: 'drop-shadow(0 0 0px #ffd700)' },
      {
        scale: 1.4,
        duration: 0.3,
        filter: 'drop-shadow(0 0 20px #ffd700)',
        repeat: 3,
        yoyo: true,
        ease: 'power1.inOut',
        onComplete: () => {
          // После анимации оставляем final scale и рамку
          gsap.set(symbolRef.value, { scale: 1.2, opacity: 1, filter: 'drop-shadow(0 0 10px #ffd700)' });
        }
      }
    )
  }
})
</script>

<template>
  <div class="symbol" :class="{'win': win}" :id="symId" ref="symbolRef">
    <img :src="getSymbolLink(props.symId)" alt="slot">
  </div>
</template>

<style scoped lang="scss">
.symbol {
  width: 100%;
  height: 61px;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: .95;

  img {
    width: 50px;
    height: 50px;
    object-fit: cover;
  }
}
</style>
