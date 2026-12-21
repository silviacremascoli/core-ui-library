<template>
  <span v-if="lightbox" class="cui-image-lightbox">
    <button
      type="button"
      class="cui-image-lightbox-trigger"
      :aria-label="`Preview image: ${alt}`"
      aria-haspopup="dialog"
      @click="openLightbox"
    >
      <img
        :src="src"
        :alt="alt"
        :width="width"
        :height="height"
        :loading="loading"
        :fetchpriority="fetchPriority"
        :srcset="srcSet"
        :sizes="sizes"
        :decoding="decoding"
        :class="classNames"
        v-bind="$attrs"
      />
    </button>
    <div
      v-if="isLightboxOpen"
      class="cui-lightbox-overlay cui-lightbox-overlay--visible"
      @mousedown="handleOutsideClick"
    >
      <div
        class="cui-lightbox"
        ref="lightboxRef"
        role="dialog"
        aria-modal="true"
        :aria-label="alt"
        tabindex="-1"
      >
        <button
          type="button"
          ref="closeButtonRef"
          class="cui-lightbox__close"
          @click="closeLightbox"
          aria-label="Close image preview"
        >
          <Icon icon="xmark" :size="lightboxIconSize" :aria-hidden="true" />
        </button>
        <img
          :src="lightboxSrc || src"
          :alt="alt"
          class="cui-lightbox__image"
        />
      </div>
    </div>
  </span>
  <img
    v-else
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
    :loading="loading"
    :fetchpriority="fetchPriority"
    :srcset="srcSet"
    :sizes="sizes"
    :decoding="decoding"
    :class="classNames"
    v-bind="$attrs"
  />
</template>

<script lang="ts">
import { defineComponent, ref, computed, watch, onUnmounted, nextTick, PropType } from 'vue';
import Icon from '../Icon/Icon.vue';
import type { ImageFit, ImageRadius, ImageLoading, ImageFetchPriority, ImageDecoding } from '../../components/Image/Image.types';
import type { IconSize } from '../../components/Icon/Icon.types';

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default defineComponent({
  name: 'Image',
  components: { Icon },
  props: {
    src: { type: String, required: true },
    alt: { type: String, required: true },
    width: { type: [Number, String], default: undefined },
    height: { type: [Number, String], default: undefined },
    fit: { type: String as PropType<ImageFit>, default: 'cover' },
    radius: { type: String as PropType<ImageRadius>, default: 'md' },
    loading: { type: String as PropType<ImageLoading>, default: 'lazy' },
    fetchPriority: { type: String as PropType<ImageFetchPriority>, default: undefined },
    srcSet: { type: String, default: undefined },
    sizes: { type: String, default: undefined },
    decoding: { type: String as PropType<ImageDecoding>, default: 'async' },
    lightbox: { type: Boolean, default: false },
    lightboxSrc: { type: String, default: '' },
    lightboxIconSize: { type: String as PropType<IconSize>, default: 'xl' },
    className: { type: String, default: '' },
  },
  setup(props) {
    const isLightboxOpen = ref(false);
    const lightboxRef = ref<HTMLElement | null>(null);
    const closeButtonRef = ref<HTMLButtonElement | null>(null);
    const restoreFocusRef = ref<HTMLElement | null>(null);

    const classNames = computed(() => {
      return [
        'cui-image',
        `cui-image--fit-${props.fit}`,
        `cui-image--radius-${props.radius}`,
        props.className
      ].filter(Boolean).join(' ');
    });

    const openLightbox = () => { isLightboxOpen.value = true; };
    const closeLightbox = () => { isLightboxOpen.value = false; };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isLightboxOpen.value) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusables = Array.from(
        lightboxRef.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []
      );
      if (focusables.length === 0) {
        event.preventDefault();
        lightboxRef.value?.focus();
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
      if (isLightboxOpen.value && lightboxRef.value && !lightboxRef.value.contains(event.target as Node)) {
        closeLightbox();
      }
    };

    watch(
      isLightboxOpen,
      (isOpen) => {
        if (isOpen) {
          restoreFocusRef.value = document.activeElement as HTMLElement;
          document.body.style.overflow = 'hidden';
          document.addEventListener('keydown', handleKeyDown);
          nextTick(() => {
            void lightboxRef.value?.offsetWidth;
            closeButtonRef.value?.focus();
          });
        } else {
          document.removeEventListener('keydown', handleKeyDown);
          document.body.style.overflow = '';
          restoreFocusRef.value?.focus();
          restoreFocusRef.value = null;
        }
      }
    );

    onUnmounted(() => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      restoreFocusRef.value?.focus();
    });

    return {
      classNames,
      isLightboxOpen,
      lightboxRef,
      closeButtonRef,
      openLightbox,
      closeLightbox,
      handleKeyDown,
      handleOutsideClick,
    };
  }
});
</script>

<style src="../../components/Image/Image.css"></style>
