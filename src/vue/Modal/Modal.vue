<template>
  <transition name="cui-modal-fade" @after-enter="onModalOpen">
    <div
      v-if="isOpen"
      :class="overlayClasses"
      @mousedown="handleOutsideClick"
    >
      <transition name="cui-modal-slide">
        <div
          :class="modalClasses"
          ref="modalRef"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="title ? titleId : undefined"
          :aria-label="title ? undefined : 'Dialog'"
          tabindex="-1"
          @keydown="handleKeyDown"
        >
          <div v-if="title || showCloseButton" class="cui-modal-header">
            <h2 v-if="title" :id="titleId" class="cui-modal-title">{{ title }}</h2>
            <button
              v-if="showCloseButton"
              type="button"
              class="cui-modal-close-button"
              @click="onClose"
              aria-label="Close modal"
            >
              &times;
            </button>
          </div>
          <div class="cui-modal-body">
            <slot>{{ content }}</slot>
          </div>
        </div>
      </transition>
    </div>
  </transition>
</template>

<script lang="ts">
import { defineComponent, ref, computed, useId, watch, onUnmounted, nextTick, PropType } from 'vue';
import type { ModalSize, ModalPosition } from '../../components/Modal/Modal.types';

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default defineComponent({
  name: 'Modal',
  props: {
    content: { type: String, default: '' },
    isOpen: { type: Boolean, default: false },
    title: { type: String, default: '' },
    size: { type: String as PropType<ModalSize>, default: 'medium' },
    position: { type: String as PropType<ModalPosition>, default: 'center' },
    closeOnOutsideClick: { type: Boolean, default: true },
    closeOnEscape: { type: Boolean, default: true },
    showCloseButton: { type: Boolean, default: true },
    className: { type: String, default: '' },
    overlayClassName: { type: String, default: '' },
  },
  emits: ['close', 'open'],
  setup(props, { emit }) {
    const modalRef = ref<HTMLElement | null>(null);
    const restoreFocusRef = ref<HTMLElement | null>(null);
    // useId() is SSR-safe: server and client render the same id, keeping the
    // dialog's accessible name intact under hydration.
    const generatedTitleId = useId();
    const titleId = `cui-modal-title-${generatedTitleId}`;

    const overlayClasses = computed(() => {
      return [
        'cui-modal-overlay',
        'cui-modal-overlay--visible',
        `cui-modal-overlay--position-${props.position}`,
        props.overlayClassName
      ].filter(Boolean).join(' ');
    });

    const modalClasses = computed(() => {
      return [
        'cui-modal',
        `cui-modal--${props.size}`,
        props.className
      ].filter(Boolean).join(' ');
    });

    const onClose = () => emit('close');

    const onModalOpen = () => {
      emit('open');
    };

    // Escape closing and Tab focus containment, scoped to the dialog element.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (props.closeOnEscape && props.isOpen && event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusables = Array.from(
        modalRef.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
      );
      if (focusables.length === 0) {
        event.preventDefault();
        modalRef.value?.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleOutsideClick = (event: MouseEvent) => {
      if (props.closeOnOutsideClick && props.isOpen && modalRef.value && !modalRef.value.contains(event.target as Node)) {
        onClose();
      }
    };

    // Scroll lock, initial focus and focus restoration, tied to the open
    // state — works regardless of whether the dialog opens before or after
    // mount, and re-runs safely if it closes and opens again.
    watch(
      () => props.isOpen,
      (isOpen) => {
        if (isOpen) {
          restoreFocusRef.value = document.activeElement as HTMLElement;
          document.body.style.overflow = 'hidden';
          nextTick(() => {
            // Focus the dialog container itself (tabindex="-1"): mouse users
            // see no focus ring on open, keyboard users Tab to the close
            // button first.
            modalRef.value?.focus();
          });
        } else {
          document.body.style.overflow = '';
          // Restore focus to the element that had it before the dialog opened.
          restoreFocusRef.value?.focus();
          restoreFocusRef.value = null;
        }
      },
      { immediate: true }
    );

    onUnmounted(() => {
      document.body.style.overflow = '';
      restoreFocusRef.value?.focus();
    });

    return {
      modalRef,
      titleId,
      overlayClasses,
      modalClasses,
      handleOutsideClick,
      handleKeyDown,
      onModalOpen,
      onClose,
    };
  }
});
</script>

<style src="../../components/Modal/Modal.css"></style>

<style>
.cui-modal-fade-enter-active, .cui-modal-fade-leave-active {
  transition: opacity var(--cui-transition-normal);
}
.cui-modal-fade-enter-from, .cui-modal-fade-leave-to {
  opacity: 0;
}
.cui-modal-fade-enter-to, .cui-modal-fade-leave-from {
  opacity: 1;
}

.cui-modal-slide-enter-active, .cui-modal-slide-leave-active {
  transition: transform var(--cui-transition-normal);
}
.cui-modal-slide-enter-from, .cui-modal-slide-leave-to {
  transform: translateY(-20px);
}
.cui-modal-slide-enter-to, .cui-modal-slide-leave-from {
  transform: translateY(0);
}
</style>
