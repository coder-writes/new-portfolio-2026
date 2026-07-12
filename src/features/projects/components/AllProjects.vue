<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import { previews } from "../../../content/projects/previews";
import { locale } from "../../../i18n/store";
import PreviewCard from "../../projects/components/PreviewCard.vue";
import NotchSection from "../../../components/NotchSection.vue";
import Banner from "../../../components/Banner.vue";
import { t } from "../../../i18n/utils/translate";
import { isFeatureEnabled } from "../../../utils/features";
import Footer from "../../../components/Footer.vue";
import gsap from "gsap";

import type { ProjectPreview } from "../../../content/types";

const loadedPreviews = ref<ProjectPreview[] | null>(null);
const titleRef = ref<HTMLElement | null>(null);
const cardsRef = ref<HTMLElement | null>(null);

const loadPreviews = async () => {
  if (!locale.value) return;
  const func = previews[locale.value as keyof typeof previews];
  if (!func) return;
  const module = await func();
  loadedPreviews.value = module.default;
};

watch(locale, loadPreviews);
onMounted(async () => {
  await loadPreviews();
  
  if (titleRef.value && cardsRef.value) {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(
      titleRef.value,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
    );
    tl.fromTo(
      cardsRef.value,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
      "-=0.4"
    );
  }
});
</script>

<template>
  <div class="all-projects">
    <!-- Header shouldn't be here since it's already rendered globally in App.vue, but wait!
         In App.vue, Header is at the top level and project background overlays it. 
         Wait, let's check App.vue. App.vue renders <Header /> at the top. So we don't need to render it here, 
         unless it's hidden by ProjectBackground. 
         ProjectBackground.vue has z-index: var(--z-index-project-background) (50). 
         Header has z-index: 90. So Header is always on top! 
         We don't need to add Header in AllProjects.vue! -->
    
    <NotchSection class="all-projects-notch-start" />
    <div class="all-projects-content">
      <div class="grid">
        <div class="all-projects-title" ref="titleRef">
          <Banner class="all-projects-title-banner" :copy="t('selected')" size="sm" animated />
          <h2 class="all-projects-title-copy">{{ t("all-projects") }}</h2>
        </div>
      </div>
      <div class="grid">
        <div class="all-projects-cards" ref="cardsRef">
          <PreviewCard v-for="preview in loadedPreviews" :key="preview.title" :preview="preview" scroller=".all-projects" />
          <PreviewCard v-if="isFeatureEnabled('startProject')" scroller=".all-projects" />
        </div>
      </div>
    </div>
    <Footer :withSocial="false" />
  </div>
</template>

<style scoped lang="scss">
.all-projects {
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100lvh;
  background-color: var(--color-beige-400);
  display: flex;
  flex-direction: column;
  overflow-y: auto; /* Allow scrolling within the overlay */
  overflow-x: hidden;
  
  /* ensure pointer events work here when visible */
  pointer-events: auto;

  &-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    gap: var(--space-xl);
    padding-left: var(--space-outer);
    padding-right: var(--space-outer);
    padding-top: 120px;
    padding-bottom: 96px;

    @include mixins.mq("md") {
      padding-top: 180px;
      padding-bottom: 144px;
      gap: var(--space-xxl);
    }

    @include mixins.mq("lg") {
      gap: var(--space-xxxl);
    }
  }

  &-title {
    position: relative;
    padding-top: var(--space-md);
    grid-column: 1 / 13;

    @include mixins.mq("md") {
      grid-column: 1 / 10;
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 8;
    }

    &-copy {
      font-weight: 900;
      letter-spacing: 0.02em;
      font-size: var(--font-size-title-md);

      @include mixins.mq("sm") {
        font-size: var(--font-size-title-lg);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xl);
      }
    }

    &-banner {
      position: absolute;
      top: 0;
      left: -8px;
      transform: translate(0, -20%) rotate(-4deg);

      @include mixins.mq("lg") {
        left: -16px;
        transform: translate(0, -20%) rotate(-6deg);
      }
    }
  }

  &-notch {
    &-start {
      position: absolute;
      top: 0;
      left: 0;
      transform: translateY(-100%);
      color: var(--color-beige-400);
      --icon-color: var(--color-beige-400);
    }
  }

  &-cards {
    max-width: 100%;
    flex: 1;
    grid-column: 1 / span 12;
    display: grid;
    gap: var(--space-lg);
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));

    @include mixins.mq("md") {
      grid-column: 1 / span 12;
    }

    @include mixins.mq("lg") {
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      grid-column: 3 / span 8;
    }

    @include mixins.mq("xl") {
      grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
    }
  }
}
</style>
