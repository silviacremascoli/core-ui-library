<template>
  <label :class="wrapperClasses">
    <input
      ref="checkboxRef"
      :id="inputId"
      type="checkbox"
      :name="name"
      :value="value"
      :checked="modelValue"
      :disabled="disabled"
      :required="required"
      @change="handleChange"
      class="cui-checkbox-input"
      :aria-invalid="error"
      :aria-checked="indeterminate ? 'mixed' : modelValue"
      v-bind="$attrs"
      :aria-describedby="describedBy"
    />
    <span
      :class="`cui-checkbox cui-checkbox--${size} cui-checkbox--${variant}`"
      aria-hidden="true"
    />
    <span v-if="label" class="cui-checkbox-label">{{ label }}</span>
    <span v-if="hasError" :id="errorId" class="cui-checkbox-error-message" role="alert">{{ errorMessage }}</span>
  </label>
</template>

<script lang="ts">
import { defineComponent, ref, computed, useId, watch, PropType } from 'vue';
import type { CheckboxSize, CheckboxVariant } from '../../components/Checkbox/Checkbox.types';

export default defineComponent({
  name: 'Checkbox',
  props: {
    label: { type: String, default: '' },
    modelValue: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    errorMessage: { type: String, default: '' },
    size: { type: String as PropType<CheckboxSize>, default: 'medium' },
    variant: { type: String as PropType<CheckboxVariant>, default: 'default' },
    id: { type: String, default: '' },
    name: { type: String, default: '' },
    value: { type: String, default: '' },
    required: { type: Boolean, default: false },
    indeterminate: { type: Boolean, default: false },
    className: { type: String, default: '' },
  },
  emits: ['update:modelValue', 'change'],
  setup(props, { emit, attrs }) {
    const checkboxRef = ref<HTMLInputElement | null>(null);
    // useId() is SSR-safe: server and client render the same id (the label
    // association stays intact under hydration), consistent with Input/Select.
    const generatedId = useId();
    const inputId = computed(() => props.id || `cui-checkbox-${generatedId}`);
    // Same error-message pattern as Select/Textarea/Input: the message gets a
    // stable id derived from the input id so aria-describedby can reference it,
    // and it is announced through role="alert".
    const errorId = computed(() => `${inputId.value}-error`);
    const hasError = computed(() => Boolean(props.error && props.errorMessage));
    // Merge a consumer-supplied aria-describedby (fallthrough attr) with the
    // error message id, so passing one does not silently drop the other.
    const describedBy = computed(() => {
      const external = (attrs['aria-describedby'] as string | undefined) ?? '';
      return [external, hasError.value ? errorId.value : ''].filter(Boolean).join(' ') || undefined;
    });

    // Handle indeterminate state
    watch(() => props.indeterminate, (newVal) => {
      if (checkboxRef.value) {
        checkboxRef.value.indeterminate = newVal;
      }
    }, { immediate: true });

    const wrapperClasses = computed(() => {
      return [
        'cui-checkbox-wrapper',
        hasError.value ? 'cui-checkbox-wrapper--has-error' : '',
        props.error ? 'cui-checkbox--error' : '',
        props.disabled ? 'cui-checkbox--disabled' : '',
        props.className
      ].filter(Boolean).join(' ');
    });

    const handleChange = (event: Event) => {
      const target = event.target as HTMLInputElement;
      const isChecked = !props.modelValue || props.indeterminate;
      emit('update:modelValue', isChecked);
      emit('change', isChecked, event);
    };

    return { checkboxRef, inputId, errorId, hasError, describedBy, wrapperClasses, handleChange };
  }
});
</script>

<style src="../../components/Checkbox/Checkbox.css"></style>