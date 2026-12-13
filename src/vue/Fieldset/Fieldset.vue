<template>
  <fieldset
    :class="classNames"
    :disabled="disabled"
    v-bind="$attrs"
  >
    <legend v-if="legend" class="cui-fieldset__legend cui-label cui-label--medium">{{ legend }}</legend>
    <slot>{{ content }}</slot>
  </fieldset>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';

export default defineComponent({
  name: 'Fieldset',
  props: {
    legend: { type: String, default: '' },
    content: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
    className: { type: String, default: '' },
  },
  setup(props) {
    const classNames = computed(() => {
      return [
        'cui-fieldset',
        props.className
      ].filter(Boolean).join(' ');
    });

    return { classNames };
  }
});
</script>

<style src="../../components/Fieldset/Fieldset.css"></style>
