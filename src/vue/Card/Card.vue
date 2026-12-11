<template>
  <div
    :class="classNames"
    @click="onClick"
    @keydown="handleKeyDown"
    :role="interactive ? 'button' : undefined"
    :tabindex="interactive ? 0 : undefined"
    v-bind="$attrs"
  >
    <slot>{{ content }}</slot>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, PropType } from 'vue';
import type { CardSize, CardVariant, CardPadding } from '../../components/Card/Card.types';

export default defineComponent({
  name: 'Card',
  props: {
    content: { type: String, default: '' },
    size: { type: String as PropType<CardSize>, default: 'medium' },
    variant: { type: String as PropType<CardVariant>, default: 'default' },
    padding: { type: String as PropType<CardPadding>, default: '' },
    interactive: { type: Boolean, default: false },
    className: { type: String, default: '' },
    onClick: { type: Function as PropType<(event: MouseEvent) => void>, default: undefined },
  },
  setup(props) {
    const classNames = computed(() => {
      return [
        'cui-card',
        `cui-card--${props.variant}`,
        props.padding ? `cui-card--padding-${props.padding}` : `cui-card--${props.size}`,
        props.interactive ? 'cui-card--interactive' : '',
        props.className
      ].filter(Boolean).join(' ');
    });

    // Interactive cards expose role="button", so they must be operable with
    // the keyboard: Enter and Space trigger the click action.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (props.interactive && props.onClick && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        props.onClick(event as unknown as MouseEvent);
      }
    };

    return { classNames, handleKeyDown };
  }
});
</script>

<style src="../../components/Card/Card.css"></style>