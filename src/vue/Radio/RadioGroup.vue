<template>
  <div :class="groupClasses" role="radiogroup" :aria-labelledby="label ? labelId : undefined">
    <span v-if="label" :id="labelId" class="cui-radio-group__label">{{ label }}</span>
    <Radio
      v-for="option in options"
      :key="option.value"
      :label="option.label"
      :checked="modelValue === option.value"
      :disabled="disabled || option.disabled"
      :error="error"
      :size="size"
      :variant="variant"
      :name="name"
      :value="option.value"
      :required="required"
      :ariaDescribedBy="hasError ? errorId : ''"
      @change="handleChange"
    />
    <span v-if="hasError" :id="errorId" class="cui-radio-group__error-message" role="alert">{{ errorMessage }}</span>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, useId, PropType } from 'vue';
import Radio from './Radio.vue';
import type { RadioSize, RadioVariant, RadioOption } from '../../components/Radio/Radio.types';

export default defineComponent({
  name: 'RadioGroup',
  components: { Radio },
  props: {
    options: { type: Array as PropType<RadioOption[]>, default: () => [] },
    label: { type: String, default: '' },
    modelValue: { type: String, default: '' },
    name: { type: String, default: '' },
    size: { type: String as PropType<RadioSize>, default: 'medium' },
    variant: { type: String as PropType<RadioVariant>, default: 'default' },
    disabled: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    errorMessage: { type: String, default: '' },
    orientation: { type: String as PropType<'horizontal' | 'vertical'>, default: 'vertical' },
    required: { type: Boolean, default: false },
    className: { type: String, default: '' },
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit }) {
    const generatedId = useId();
    const labelId = `cui-radio-group-${generatedId}-label`;
    const errorId = `cui-radio-group-${generatedId}-error`;
    const hasError = computed(() => Boolean(props.error && props.errorMessage));

    const groupClasses = computed(() => {
      return [
        'cui-radio-group',
        `cui-radio-group--${props.orientation}`,
        hasError.value ? 'cui-radio-group--has-error' : '',
        props.error ? 'cui-radio-group--error' : '',
        props.disabled ? 'cui-radio-group--disabled' : '',
        props.className
      ].filter(Boolean).join(' ');
    });

    const handleChange = (value: string, event: Event) => {
      emit('update:modelValue', value);
      emit('change', value, event);
    };

    return { labelId, errorId, hasError, groupClasses, handleChange };
  }
});
</script>

<style src="../../components/Radio/Radio.css"></style>
