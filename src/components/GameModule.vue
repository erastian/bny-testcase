<script setup lang="ts">
import Game from '@/components/Game.vue';
import { onMounted, ref } from 'vue';
import gsap from 'gsap';

const gameRef = ref<InstanceType<typeof Game> | null>(null);
const buttonRef = ref<HTMLElement | null>(null);

const spinTrigger = () => {
  gameRef.value?.spin();
}

onMounted(() => {
  if (!buttonRef.value) return;

  const shadowEl = buttonRef.value.querySelector<HTMLElement>('.shadow');

  gsap.to(shadowEl, {
    filter: 'blur(30px)',
    opacity: 0.8,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
})

</script>

<template>
  <div class="game-module">
    <div class="message">
      <p>SPIN TO GET A BONUS</p>
    </div>
    <div class="game-container">
      <div class="reel-frame">
        <img src="@/assets/images/reel-frame.png" alt="frame">
      </div>
      <div class="game">
        <Game ref="gameRef"/>
      </div>
      <div class="reel-dividers">
        <img src="@/assets/images/reel-divider.png" alt="dividers">
      </div>
      <div class="reel-base">
        <img src="@/assets/images/reel-base.png" alt="base">
      </div>
    </div>
    <div class="action-button" @click="spinTrigger" ref="buttonRef">
      <div class="shadow"></div>
      <div class="ellipse"></div>
      <div class="vector">
        <svg width="91" height="67" viewBox="0 0 91 67" fill="none"
             xmlns="http://www.w3.org/2000/svg">
          <path
            d="M18.1027 14.5957L33.507 31.4531H33.7365V32.8994L33.1515 32.2598H23.631C23.6285 32.2634 23.6249 32.2676 23.6212 32.2734C23.5821 32.3355 23.536 32.459 23.5021 32.6631C23.4355 33.0646 23.436 33.6345 23.4787 34.2607C23.5635 35.5037 23.8048 36.854 23.8927 37.2559L24.0675 37.9814C26.0298 45.4444 32.4931 51.8112 39.9709 53.7051C47.6848 55.6587 54.6077 53.4522 60.9796 48.5469L61.2755 48.3193L61.5255 48.5957L68.2296 56.0195L68.3322 56.1328L68.3332 56.2861L68.3419 57.1221L68.3439 57.3018L68.2111 57.4238C51.9712 72.3437 25.7734 67.6215 15.7355 48.1094L15.5011 47.6455C12.996 42.5864 12.3076 37.7324 11.8439 32.2637H0.930817L1.56851 31.585L17.5109 14.5918L17.8087 14.2744L18.1027 14.5957ZM22.5138 9.18848C38.8816 -5.84927 65.365 -0.929577 75.2238 18.9707C77.7287 24.0295 78.4163 28.8832 78.88 34.3516H89.7941L73.214 52.0234L72.9162 52.3418L72.6222 52.0195L57.0939 35.0273L56.4767 34.3516H67.0939C67.0964 34.348 67.1 34.3436 67.1037 34.3379C67.1428 34.2758 67.189 34.153 67.2228 33.9492C67.2895 33.5477 67.289 32.9778 67.2462 32.3516C67.1614 31.1079 66.92 29.7567 66.8322 29.3555V29.3545C65.1095 21.5821 58.4725 14.8621 50.7541 12.9072C43.04 10.9536 36.1173 13.16 29.7453 18.0654L29.4494 18.293L29.1994 18.0156L22.4953 10.5918L22.3927 10.4785L22.3918 10.3262L22.383 9.48926L22.381 9.30957L22.5138 9.18848Z"
            fill="#002778" stroke="#FFE094" stroke-width="0.806468"/>
        </svg>

      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.game-module {
  display: flex;
  flex-direction: column;
  z-index: 1000;
  pointer-events: none;

  .message {
    background-color: #002778;
    width: 238px;
    height: 45px;
    box-shadow: 0 0 10.8785px #0B2252;
    color: #FFBB04;
    font-weight: 900;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 0 auto -65px;
  }

  .game-container {
    position: relative;
    width: 100%;
    min-height: 400px;
    height: auto;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .reel-frame, .reel-base, .reel-dividers, .game {
    position: absolute;
    width: 100%;
    height: 100%;
    max-width: 405px;
    pointer-events: none;

    img {
      object-fit: contain;
      width: 100%;
      height: 100%;
    }
  }

  .reel-frame {
    z-index: 11;
  }

  .game {
    z-index: 10;
  }

  .reel-dividers {
    z-index: 9;
  }

  .reel-base {
    z-index: 8;
  }
}

.action-button {
  width: 95px;
  height: 95px;
  flex: none;
  order: 1;
  flex-grow: 0;
  position: relative;
  margin: -90px auto 10px;
  z-index: 15;
  cursor: pointer;
  pointer-events: auto;


  /* Ellipse 63 */
  .shadow {
    position: absolute;
    width: 150px;
    height: 95px;
    left: -30%;
    border-radius: 50%;
    background: #FFEE04;
    mix-blend-mode: soft-light;
    filter: blur(22px);
    z-index: 1;
  }

  .ellipse {
    position: absolute;
    width: 95px;
    height: 95px;
    border-radius: 50%;
    background: linear-gradient(180deg, #FFE6A2 0%, #FFBB04 58.56%, #997002 132.4%);
    z-index: 2;
  }

  .vector {
    position: absolute;
    z-index: 3;
    top: 52%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
}
</style>
