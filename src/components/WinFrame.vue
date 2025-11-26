<script setup lang="ts">
import { inject, onMounted, ref } from 'vue';
import gsap from 'gsap';

const frameRef = ref<HTMLElement | null>(null);
const claimButtonRef = ref<HTMLElement | null>(null);
const particlesContainerRef = ref<HTMLElement | null>(null);
const hideWinFrame = inject<() => void>('hideWinFrame');

onMounted(() => {
  if (!claimButtonRef.value || !particlesContainerRef.value || !frameRef.value) return;

  gsap.from(frameRef.value, {
    duration: 0.6,
    opacity: 0,
    ease: "power3.out"
  });

  const button = claimButtonRef.value;
  const container = particlesContainerRef.value;

  container.style.position = 'absolute';
  container.style.top = '0';
  container.style.left = '50%';
  container.style.width = '0';
  container.style.height = '0';
  container.style.pointerEvents = 'none';
  container.style.transform = 'translateX(-50%)';

  button.addEventListener('mouseenter', () => {
    gsap.to(button, {
      filter: 'drop-shadow(0 0 7px #FFFB04)',
      duration: 0.3,
      ease: 'power1.out'
    });
  });

  button.addEventListener('mouseleave', () => {
    gsap.to(button, {
      filter: 'drop-shadow(0 0 1px #FFFB04)',
      duration: 0.3,
      ease: 'power1.in'
    });
  });

  const spawnParticle = () => {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    container.appendChild(particle);

    const baseAngle = -Math.PI / 3;
    const angleVariation = (Math.random() - 0.5) * 0.3;
    const angle = baseAngle + angleVariation;

    const distance = 50 + Math.random() * 50;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    const scale = 1 + Math.random();
    const duration = 1 + Math.random();

    Object.assign(particle.style, {
      position: 'absolute',
      width: '3px',
      height: '3px',
      background: 'white',
      borderRadius: '50%',
      opacity: '1',
      pointerEvents: 'none',
      left: '50%',
      top: '50%',
      transform: 'translate(-50%, -50%)'
    });

    gsap.fromTo(particle,
      { x: 0, y: 0, scale, opacity: 1 },
      {
        x,
        y,
        opacity: 0,
        scale: scale * 0.5,
        duration,
        ease: 'power1.out',
        onComplete: () => particle.remove()
      }
    );
  };

  const loop = () => {
    spawnParticle();
    gsap.delayedCall(0.2 + Math.random() * 0.2, loop);
  };

  loop();

});

</script>

<template>
  <div class="win-frame" ref="frameRef">
    <div class="logo">
      <a href="#">
        <img src="@/assets/images/logo.png" alt="logo">
      </a>
    </div>
    <div class="slogan">
      <div class="">YOU WIN!</div>
      <div class="">450%</div>
      <div class="">DEPOSIT BONUS</div>
    </div>
    <div class="claim-container">
      <div class="particles-container" ref="particlesContainerRef">
        <img src="@/assets/images/particles.png" alt="particles">
      </div>
      <button type="button" class="claim-button" ref="claimButtonRef" @click="hideWinFrame">
        CLAIM NOW
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.win-frame {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: rgba(3, 84, 255, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  .logo {
    padding-bottom: 14px;

    img {
      width: 227px;
      height: 49px;
      object-fit: cover;
    }
  }

  .slogan {
    background-color: #002778;
    padding: 39px 47.5px 69px;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;

    div:nth-child(1) {
      color: #FFBB04;
      font-weight: 900;
      font-size: 24px;
    }

    div:nth-child(2) {
      color: #fff;
      font-size: 72px;
      font-weight: 900;
      line-height: 1;
    }

    div:nth-child(3) {
      color: #49A5FF;
      font-size: 24px;
      font-weight: 900;
    }
  }

  .claim-container {
    position: relative;


    .particles-container {
      position: absolute;
      top: 0;
      left: 50%;
      width: 197px;
      height: 46px;
      pointer-events: none;
      z-index: 1500;

      img {
        transform: translate(-50%, -153%);
        width: 197px;
      }


      .particle {
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        opacity: 0.8;
      }
    }

    .claim-button {
      border: 0;
      width: 215.28px;
      height: 69.2px;
      background: linear-gradient(180deg, #FFFB04 0.57%, #D89E02 100.39%);
      border-radius: 3.28724px;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-top: -36px;
      font-weight: 800;
      font-size: 24px;
      color: #0b2252;
      cursor: pointer;
      position: relative;
      z-index: 2000;

      &:active {
        opacity: .8;
      }


    }
  }
}
</style>
