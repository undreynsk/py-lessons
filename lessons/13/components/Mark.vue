<!-- Метка для преподавателя в углу слайда: конец отрезка урока. -->
<script setup>
defineProps( { text: String } )
</script>

<template>
  <div class="lesson-mark">{{ text }}</div>
</template>

<style scoped>
.lesson-mark {
  position: absolute;
  right: 2.2rem;
  bottom: 1.1rem;
  font-size: 0.72rem;
  color: #9a9aad;
  letter-spacing: 0.02em;
}
</style>
