<script setup lang="ts">
import { symbols } from '@/shared/symbols';
import { ref, onMounted, nextTick, inject } from 'vue';
import gsap from 'gsap';
import Symbol from '@/components/Symbol.vue';

const SYMBOL_HEIGHT = 61;
const SPINS_MIN = 3;
const SPINS_MAX = 6;

const VISIBLE_SYMBOLS = 4;
const BASE_LENGTH = 12 + 2;
const DUPLICATION = 6;

const reelRefs = ref<(HTMLElement | null)[]>([]);
const spinCount = ref(0);
const triggerWinFrame = inject<() => void>('triggerWinFrame');


const generateReel = (): string[] => {
  const baseSymbols: string[] = Array.from({ length: 12 }, () => {
    const r = Math.floor(Math.random() * symbols.length);
    return symbols[r]?.id ?? '';
  });

  const insertPos = Math.floor(Math.random() * (baseSymbols.length + 1));
  baseSymbols.splice(insertPos, 0, 'win', 'win');

  const reel: string[] = [];
  for (let i = 0; i < DUPLICATION; i++) {
    reel.push(...baseSymbols);
  }

  return reel;
};

const reels = ref<string[][]>(
  Array.from({ length: 6 }, generateReel)
);

onMounted(() => {
  reelRefs.value.forEach(el => {
    if (!el) return;
    gsap.set(el, { y: 0 });
  });
});

const checkWin = () => {
  reels.value.forEach((reel, reelIndex) => {
    const col = reelRefs.value[reelIndex];
    if (!col) return;

    const currentY = -gsap.getProperty(col, 'y');
    const startIndex = Math.floor(currentY / SYMBOL_HEIGHT);
    const visibleSymbols: string[] = [];
    const visibleIndexes: number[] = [];

    for (let i = 0; i < VISIBLE_SYMBOLS; i++) {
      const idx = (startIndex + i) % BASE_LENGTH;
      visibleSymbols.push(reel[idx] as string);
      visibleIndexes.push(idx)
    }

    const winCount = visibleSymbols.filter(id => id === 'win').length;

    if (winCount >= 2 && spinCount.value >= 3) {
      visibleWins.value[reelIndex] = visibleIndexes.filter(idx => reel[idx] === 'win')
      triggerWinFrame?.()
    }
  });
};

const findWinningPosition = (reel: string[]): number => {
  let firstWinIndex = -1;
  for (let i = 0; i < reel.length - 1; i++) {
    if (reel[i] === 'win' && reel[i + 1] === 'win') {
      firstWinIndex = i;
      break;
    }
  }

  if (firstWinIndex === -1) {
    const maxStart = BASE_LENGTH - VISIBLE_SYMBOLS;
    return Math.floor(Math.random() * (maxStart + 1));
  }

  let stopIndex = firstWinIndex;

  const maxStart = BASE_LENGTH - VISIBLE_SYMBOLS;
  if (stopIndex > maxStart) stopIndex = maxStart;

  return stopIndex;
};


const spin = () => {
  spinCount.value++;

  visibleWins.value = Array.from({ length: reels.value.length }, () => []);

  nextTick(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        reelRefs.value.forEach(col => {
          if (!col) return;
          let y = gsap.getProperty(col, 'y');
          y = Math.round(y as number / SYMBOL_HEIGHT) * SYMBOL_HEIGHT;
          gsap.set(col, { y });
        });
        checkWin();
      }
    });

    reels.value.forEach((reel, i) => {
      const col = reelRefs.value[i];
      if (!col) return;

      const oneReelHeight = BASE_LENGTH * SYMBOL_HEIGHT;
      const spins = Math.floor(Math.random() * (SPINS_MAX - SPINS_MIN)) + SPINS_MIN;
      let finalY: number;

      if (spinCount.value === 3) {
        const firstWinIndex = findWinningPosition(reel);
        finalY = -(firstWinIndex * SYMBOL_HEIGHT);
        console.log(firstWinIndex)
      } else {
        const maxStopIndex = BASE_LENGTH - VISIBLE_SYMBOLS;
        const stopIndex = Math.floor(Math.random() * (maxStopIndex + 1));
        const stopOffset = stopIndex * SYMBOL_HEIGHT;
        const spinOffset = spins * oneReelHeight;

        finalY = gsap.getProperty(col, 'y') as number - (spinOffset + stopOffset);

        const totalHeight = reel.length * SYMBOL_HEIGHT;
        finalY = ((finalY % totalHeight) + totalHeight) % totalHeight;
        finalY = -finalY;

        const maxY = 4880;
        finalY = Math.max(-maxY, Math.min(finalY, maxY));
      }

      tl.to(
        col,
        {
          y: finalY,
          duration: 2 + Math.random() * 1.5,
          ease: 'power3.inOut',
        },
        '<'
      );
    });
  });


};

const visibleWins = ref<number[][]>(
  Array.from({ length: reels.value.length }, () => [])
);

defineExpose({ spin, reels, reelRefs });
</script>


<template>
  <div class="rows-holder">
    <div
      class="row"
      v-for="(reel, idx) in reels"
      :key="idx"
    >
      <div class="symbols-container" :ref="el => (reelRefs[idx] = el as HTMLElement | null)">
        <Symbol v-for="(symbol, i) in reel" :key="i" :sym-id="symbol"
                :win="spinCount >=3 ? visibleWins[idx]?.includes(i) : false"/>
      </div>
    </div>
  </div>
</template>


<style scoped lang="scss">
.rows-holder {
  display: flex;
  height: 244px;
  width: 382px;
  margin: 73px 10px 0;
  overflow: hidden;
  justify-content: space-around;

  .row {
    position: relative;
    width: 64px;
    height: 100%;
    overflow: hidden;

    .symbols-container {
      position: absolute;
      display: flex;
      flex-direction: column;
      justify-content: center;
      left: 0;
      top: 0;
      width: 100%;
      will-change: transform;
      transform: translateY(0);
    }
  }
}

</style>




