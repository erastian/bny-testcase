<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import gsap from 'gsap';
import charImage from '@/assets/images/character.png';

const props = defineProps<{
  container: HTMLElement | null
}>()

const parallaxLayerRef = ref<HTMLElement | null>(null);
const effectRef = ref<HTMLElement | null>(null);
const characterRef = ref<HTMLElement | null>(null);


const handleParallax = (e: MouseEvent) => {
  const rect = props.container?.getBoundingClientRect();
  if (!rect || rect.width === 0 || rect.height === 0) return;

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const offsetX = -((x - centerX) / centerX) * 8;
  const offsetY = -((y - centerY) / centerY) * 4;

  const bgImage = parallaxLayerRef.value?.querySelector('img');
  if (!bgImage) return;

  gsap.to(bgImage, {
    x: offsetX,
    y: offsetY + 60,
    duration: .5,
    ease: 'power2.out',
    overwrite: true,
  })
}

onMounted(() => {
  nextTick(() => {
    props.container?.addEventListener('mousemove', handleParallax);
    const effectElement = effectRef.value?.querySelector('div');
    const img = characterRef.value?.querySelector('img');

    if (!img || !effectElement) return;


    const startAnimation = () => {
      const rect = props.container?.getBoundingClientRect();

      if (!rect) return;

      const centerY = rect.height / 2;
      const offsetY = centerY - img.height / 2;
      gsap.set(img, { y: offsetY })
      gsap.to(img, {
        y: offsetY + 10,
        duration: 2.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      gsap.set(effectElement, { opacity: .6 })
      gsap.to(effectElement, {
        opacity: 1,
        scale: 1.6,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }
    if (img.complete) {
      startAnimation();
    } else {
      img.onload = startAnimation;
    }
  })
})

onUnmounted(() => {
  props.container?.removeEventListener('mousemove', handleParallax)
})

</script>

<template>
  <div class="background">
    <div class="background-layer character" ref="characterRef">
      <img :src="charImage" alt="character"/>
    </div>
    <div class="background-layer effect" ref="effectRef">
      <div></div>
    </div>
    <div class="background-layer back" ref="parallaxLayerRef">
      <img src="@/assets/images/bg.png" alt="bg image"/>
    </div>
  </div>
</template>

<style scoped lang="scss">
.background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: auto;
  background-color: #6562CB;

  .background-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  .character, .effect, .back {
    pointer-events: none;
  }

  .character {
    position: absolute;
    z-index: 10;
    left: 0;
    top: 0;
    width: 100%;
    will-change: transform;

    img {
      position: absolute;
      left: 50%;
      top: -4%;
      object-fit: cover;
      height: 695px;
      object-position: center;
      will-change: transform;
      transform: translate(-50%, -50%) translate3d(40px, 10%, 0);
    }
  }

  .effect {
    position: absolute;
    z-index: 5;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    div {
      width: 291px;
      height: 291px;
      border-radius: 50%;
      background: radial-gradient(circle at center, #ffffe3 0%, transparent 70%);
      opacity: 1;
    }
  }

  .back {
    position: relative;
    z-index: 1;
    mask-image: linear-gradient(to bottom, transparent 0%, transparent 6%, #6562CB 150px);
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, transparent 6%, #6562CB 150px);
    will-change: transform;
    transform: translate3d(0, 0, 0);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      transform: scale(1.05) translateY(60px);
    }
  }
}
</style>
