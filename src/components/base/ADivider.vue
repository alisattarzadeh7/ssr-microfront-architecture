<script lang="ts" setup>
interface ADivider {
  tag?: string;
}

defineProps<ADivider>();
</script>

<template>
  <component :is="tag || 'hr'" class="a-divider" aria-hidden />
</template>

<style lang="scss">
.a-divider {
  align-self: stretch;
  min-height: 1px;
  min-width: 1px;
  margin: 0;
  border: none;
  flex: 0 1 0;
  height: auto;
  width: auto;
  max-width: 100%;
  background: var(--border-1);
}
</style>
