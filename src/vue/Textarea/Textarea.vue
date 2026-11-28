<template>
  <div class="cui-textarea-wrapper">
    <label v-if="label" :for="textareaId" class="cui-textarea-label">
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>
    
    <textarea
      :id="textareaId"
      :name="name || undefined"
      :class="classNames"
      :value="modelValue"
      :placeholder="placeholder"
      :rows="rows"
      :cols="cols"
      :disabled="disabled"
      :readonly="readOnly"
      :required="required"
      :maxlength="maxLength"
      :minlength="minLength"
      :aria-label="label ? undefined : ariaLabel || undefined"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="describedBy || undefined"
      @input="handleInput"
      @focus="$emit('focus', $event)"
      @blur="$emit('blur', $event)"
      v-bind="$attrs"
    />

    <span v-if="error && errorMessage" :id="textareaId + '-error'" class="cui-textarea-error-message" role="alert">
      {{ errorMessage }}
    </span>

    <div
      v-if="maxLength"
      :class="['cui-textarea-counter', { 'cui-textarea-counter--error': characterCount > maxLength }]"
      role="status"
      aria-live="polite"
    >
      {{ characterCount }}/{{ maxLength }}
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, useId, watch, PropType } from 'vue';
import type { TextareaSize, TextareaVariant } from '../../components/Textarea/Textarea.types';

export default defineComponent({
  name: 'Textarea',
  props: {
    modelValue: { type: String, default: '' },
    label: { type: String, default: '' },
    ariaLabel: { type: String, default: '' },
    ariaDescribedBy: { type: String, default: '' },
    placeholder: { type: String, default: '' },
    size: { type: String as PropType<TextareaSize>, default: 'medium' },
    variant: { type: String as PropType<TextareaVariant>, default: 'default' },
    disabled: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    errorMessage: { type: String, default: '' },
    rows: { type: Number, default: 4 },
    cols: { type: Number, default: undefined },
    readOnly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    id: { type: String, default: '' },
    name: { type: String, default: '' },
    maxLength: { type: Number, default: undefined },
    minLength: { type: Number, default: undefined },
    className: { type: String, default: '' },
  },
  emits: ['update:modelValue', 'change', 'focus', 'blur'],
  setup(props, { emit }) {
    // useId() is SSR-safe: server and client generate the same id, so
    // Astro/Vue hydration keeps the <label for> association intact.
    const generatedId = useId();
    const textareaId = computed(() => props.id || `cui-textarea-${generatedId}`);
    const characterCount = ref(props.modelValue.length);

    const describedBy = computed(() => {
      return [props.ariaDescribedBy, props.error && props.errorMessage ? `${textareaId.value}-error` : '']
        .filter(Boolean)
        .join(' ') || undefined;
    });

    const classNames = computed(() => {
      return [
        'cui-textarea',
        `cui-textarea--${props.size}`,
        props.variant !== 'default' ? `cui-textarea--${props.variant}` : '',
        props.error ? 'cui-textarea--error' : '',
        props.readOnly ? 'cui-textarea--read-only' : '',
        props.className
      ].filter(Boolean).join(' ');
    });

    const handleInput = (event: Event) => {
      const target = event.target as HTMLTextAreaElement;
      characterCount.value = target.value.length;
      emit('update:modelValue', target.value);
      emit('change', target.value, event);
    };

    watch(() => props.modelValue, (newVal) => {
      characterCount.value = newVal.length;
    });

    return { textareaId, describedBy, classNames, characterCount, handleInput };
  }
});
</script>

<style src="../../components/Textarea/Textarea.css"></style>