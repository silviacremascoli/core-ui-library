<template>
  <label :class="wrapperClasses">
    <input
      :id="inputId"
      type="radio"
      :name="name"
      :value="value || 'on'"
      :checked="checked"
      :disabled="disabled"
      :required="required"
      @change="handleChange"
      class="cui-radio-input"
      :aria-invalid="error"
      :aria-describedby="describedBy"
      v-bind="$attrs"
    />
    <span
      :class="`cui-radio cui-radio--${size} cui-radio--${variant}`"
      aria-hidden="true"
    />
    <span v-if="label" class="cui-radio-label">{{ label }}</span>
    <span v-if="hasError" :id="errorId" class="cui-radio-error-message" role="alert">{{ errorMessage }}</span>
  </label>
</template>

<script lang="ts">
import { defineComponent, computed, useId, PropType } from 'vue';
import type { RadioSize, RadioVariant } from '../../components/Radio/Radio.types';

export default defineComponent({
  name: 'Radio',
  props: {
    label: { type: String, default: '' },
    checked: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    errorMessage: { type: String, default: '' },
    size: { type: String as PropType<RadioSize>, default: 'medium' },
    variant: { type: String as PropType<RadioVariant>, default: 'default' },
    id: { type: String, default: '' },
    name: { type: String, default: '' },
    value: { type: String, default: '' },
    required: { type: Boolean, default: false },
    ariaDescribedBy: { type: String, default: '' },
    className: { type: String, default: '' },
  },
  emits: ['change'],
  setup(props, { emit, attrs }) {
    const generatedId = useId();
    const inputId = computed(() => props.id || `cui-radio-${generatedId}`);
    const errorId = computed(() => `${inputId.value}-error`);
    const hasError = computed(() => Boolean(props.error && props.errorMessage));
    const describedBy = computed(() => {
      const external = ((attrs['aria-describedby'] as string | undefined) ?? '') || props.ariaDescribedBy;
      return [external, hasError.value ? errorId.value : ''].filter(Boolean).join(' ') || undefined;
    });

    const wrapperClasses = computed(() => {
      return [
        'cui-radio-wrapper',
        hasError.value ? 'cui-radio-wrapper--has-error' : '',
        props.error ? 'cui-radio--error' : '',
        props.disabled ? 'cui-radio--disabled' : '',
        props.className
      ].filter(Boolean).join(' ');
    });

    const handleChange = (event: Event) => {
      const target = event.target as HTMLInputElement;
      emit('change', target.value || 'on', event);
    };

    return { inputId, errorId, hasError, describedBy, wrapperClasses, handleChange };
  }
});
</script>

<style src="../../components/Radio/Radio.css"></style>
