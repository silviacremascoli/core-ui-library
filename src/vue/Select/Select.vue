<template>
  <div :class="wrapperClass">
    <label v-if="label" :for="selectId" class="cui-select-label">
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>

    <div class="cui-select-control">
      <select
        :id="selectId"
        :name="name || undefined"
        :class="classNames"
        v-model="selected"
        :disabled="disabled"
        :required="required"
        :aria-label="label ? undefined : ariaLabel || undefined"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="describedBy || undefined"
        @change="handleChange"
        @keydown="handleKeydown"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
        v-bind="$attrs"
      >
        <option value="" disabled hidden>
          {{ placeholder }}
        </option>
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
        >
          {{ option.label }}
        </option>
      </select>

      <div class="cui-select-arrow" aria-hidden="true" v-html="arrowMarkup"></div>
    </div>

    <span v-if="error && errorMessage" :id="errorId" class="cui-select-error-message" role="alert">
      {{ errorMessage }}
    </span>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed, ref, useId, PropType } from 'vue';
import type { SelectOption, SelectSize } from '../../components/Select/Select.types';
import { resolveIconMarkupAsync, resolveIconMarkupSyncIfLoaded } from '../../components/Icon/Icon.lazy';
import { handleSelectKeydown } from '../../components/Select/Select.behavior';

export default defineComponent({
  name: 'Select',
  props: {
    options: { type: Array as PropType<SelectOption[]>, default: () => [] },
    modelValue: { type: String, default: '' },
    label: { type: String, default: '' },
    ariaLabel: { type: String, default: '' },
    placeholder: { type: String, default: 'Select an option' },
    id: { type: String, default: '' },
    name: { type: String, default: '' },
    required: { type: Boolean, default: false },
    ariaDescribedBy: { type: String, default: '' },
    size: { type: String as PropType<SelectSize>, default: 'medium' },
    disabled: { type: Boolean, default: false },
    error: { type: Boolean, default: false },
    errorMessage: { type: String, default: '' },
    className: { type: String, default: '' },
    fullWidth: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'change', 'focus', 'blur'],
  setup(props, { emit }) {
    // useId() is SSR-safe: server and client generate the same id, so
    // Astro/Vue hydration keeps the <label for> association intact.
    const generatedId = useId();
    const selectId = computed(() => props.id || `cui-select-${generatedId}`);
    const errorId = computed(() => `${selectId.value}-error`);

    const selected = computed({
      get: () => props.modelValue,
      set: (value: string) => emit('update:modelValue', value),
    });

    const describedBy = computed(() => {
      return [props.ariaDescribedBy, props.error && props.errorMessage ? errorId.value : '']
        .filter(Boolean)
        .join(' ') || undefined;
    });

    const classNames = computed(() => {
      return [
        'cui-select',
        `cui-select--${props.size}`,
        props.error ? 'cui-select--error' : '',
        props.className
      ].filter(Boolean).join(' ');
    });

    const wrapperClass = computed(() => {
      return [
        'cui-select-wrapper',
        props.fullWidth ? 'cui-select-wrapper--full-width' : ''
      ].filter(Boolean).join(' ');
    });

    // In SSR the registry is preloaded, so the chevron resolves
    // synchronously; in the browser it arrives with the lazy chunk.
    const arrowMarkup = ref(resolveIconMarkupSyncIfLoaded('chevron-down') ?? '');
    resolveIconMarkupAsync('chevron-down')
      .then((markup) => { arrowMarkup.value = markup ?? ''; })
      .catch(() => { /* Registry unavailable; select stays usable. */ });

    const handleChange = (event: Event) => {
      const target = event.target as HTMLSelectElement;
      emit('change', target.value, event);
    };

    const handleKeydown = (event: KeyboardEvent) => {
      handleSelectKeydown(event);
    };

    return {
      selectId,
      errorId,
      selected,
      describedBy,
      classNames,
      wrapperClass,
      arrowMarkup,
      handleChange,
      handleKeydown
    };
  }
});
</script>

<style src="../../components/Select/Select.css"></style>
