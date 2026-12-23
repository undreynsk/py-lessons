<!-- Точки внизу слайда: сколько шагов внутри него и на каком мы сейчас. -->
<script setup>
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const { clicks, clicksTotal } = useNav()

// шагов столько, сколько переходов плюс исходное состояние
const steps = computed( () => clicksTotal.value + 1 )

// индикатор нужен только там, где внутри слайда есть движение
const visible = computed( () => clicksTotal.value > 0 )
</script>

<template>
  <div v-if="visible" class="step-dots">
    <span
      v-for="i in steps"
      :key="i"
      class="dot"
      :class="{ done: i - 1 <= clicks }"
    />
  </div>
</template>

<style scoped>
.step-dots {
  position: absolute;
  left: 2.6rem;
  bottom: 1.2rem;
  display: flex;
  gap: 0.38rem;
  align-items: center;
}

.dot {
  width: 0.42rem;
  height: 0.42rem;
  border-radius: 50%;
  background: #d8d8e0;
  transition: background 0.2s;
}

.dot.done {
  background: #2d6cdf;
}
</style>
