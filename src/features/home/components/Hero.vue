<script setup>
import Button from "../../../components/Button.vue";
import Banner from "../../../components/Banner.vue";
import { preloaderVisible } from "../../../composables/usePreloader";
import { t } from "../../../i18n/utils/translate";
import gsap from "gsap";
import { onMounted, ref } from "vue";

const titleRef = ref<HTMLElement | null>(null);
const bannerRef = ref<HTMLElement | null>(null);

onMounted(() => {
  const tl = gsap.timeline({ delay: 0.5 });
  if (titleRef.value) {
    const chars = titleRef.value.querySelectorAll(".char");
    tl.fromTo(
      chars,
      { y: 80, opacity: 0, rotateX: -90 },
      { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.05, ease: "back.out(1.5)" }
    );
  }
  if (bannerRef.value) {
    tl.fromTo(
      bannerRef.value,
      { scale: 0, rotation: -30, opacity: 0 },
      { scale: 1, rotation: -5, opacity: 1, duration: 0.8, ease: "elastic.out(1, 0.5)" },
      "-=0.4"
    );
  }
});
</script>

<template>
  <div class="hero">
    <div class="hero-content grid">
      <div class="hero-content-inner" id="hero-content-inner">
        <div class="hero-content-copys">
          <h1 class="hero-title" ref="titleRef" style="perspective: 400px;">
            <span style="display: inline-block" class="char">R</span><span style="display: inline-block" class="char">i</span><span style="display: inline-block" class="char">s</span><span style="display: inline-block" class="char">h</span><span style="display: inline-block" class="char">i</span><br />
            <span style="display: inline-block" class="char">V</span><span style="display: inline-block" class="char">e</span><span style="display: inline-block" class="char">r</span><span style="display: inline-block" class="char">m</span><span style="display: inline-block" class="char">a</span>
          </h1>
          <div ref="bannerRef">
            <Banner class="hero-banner" :copy="t('job-title')" v-if="!preloaderVisible" animated />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.hero {
  max-height: calc(var(--lvh) * 100);
  height: calc(var(--lvh) * 100);
  width: 100%;
  display: flex;
  position: relative;
  overflow: hidden;

  &-content {
    align-items: center;
    justify-content: center;
    height: 46%;

    @include mixins.landscape {
      height: 100%;

      @include mixins.mq("md") {
        padding-bottom: 30%;
      }

      @include mixins.mq("lg") {
        padding-bottom: 5%;
      }
    }

    &-inner {
      transform-origin: center center;
      grid-column: 1 / 13;
      gap: var(--space-xxl);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: fit-content;
      position: relative;
      left: 50%;
      transform: translateX(-50%);

      @include mixins.landscape {
        left: 0;
        transform: translateX(0);
        grid-column: 2 / 13;
        width: fit-content;
      }
    }

    &-copys {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);

      @include mixins.mq("md") {
        gap: var(--space-md);
      }
    }

    &-button {
      width: fit-content;
    }
  }

  &-title {
    font-weight: 900;
    letter-spacing: 0.02em;
    font-size: var(--font-size-title-lg);

    @include mixins.landscape {
      font-size: var(--font-size-title-lg);
    }

    @include mixins.landscape-large {
      @include mixins.mq("sm") {
        font-size: var(--font-size-title-xl);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xxl);
      }
    }
  }

  &-banner {
    position: absolute;
    bottom: 0;
    right: -16px;
    z-index: 10;
    transform: rotate(-5deg) translate(0, 65%);

    @include mixins.mq("sm") {
      right: -24px;
      transform: rotate(-5deg) translate(0, 70%);
    }

    @include mixins.mq("lg") {
      right: -32px;
      transform: rotate(-5deg) translate(0, 80%);
    }
  }
}
</style>
