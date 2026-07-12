<script setup lang="ts">
import { onMounted, ref, onUnmounted } from "vue";
import gsap from "gsap";
import NotchSection from "../../../components/NotchSection.vue";
import Banner from "../../../components/Banner.vue";

const experienceRef = ref<HTMLElement | null>(null);

const education = [
  {
    school: "Kamla Nehru Institute of Technology",
    degree: "Bachelor of Technology in Electronics Engineering",
    date: "08/2023 - 07/2027",
    location: "Sultanpur, Uttar Pradesh",
    gpa: "Current CGPA: 9.02"
  },
  {
    school: "Kailas Saraswati Inter College",
    degree: "Intermediate",
    date: "04/2020 - 04/2022",
    location: "Kanpur, Uttar Pradesh",
    gpa: "Percentage: 82%"
  }
];

const cpStats = [
  { platform: "LeetCode", details: "847+ problems solved, strong algorithmic thinking" },
  { platform: "Codeforces", details: "Current Rating: 1534 (Specialist)" },
  { platform: "CodeChef", details: "4 Stars, consistent performance in competitions" },
  { platform: "GeeksforGeeks", details: "Active problem solver with long streak" }
];

let tl: gsap.core.Timeline | null = null;

onMounted(() => {
  if (experienceRef.value) {
    tl = gsap.timeline({
      scrollTrigger: {
        trigger: experienceRef.value,
        start: "top 75%",
      }
    });
    
    tl.fromTo(
      ".experience-title-copy",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );
    
    tl.fromTo(
      ".exp-column-title",
      { x: -20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.5, stagger: 0.2, ease: "power2.out" },
      "-=0.3"
    );

    tl.fromTo(
      ".exp-card",
      { y: 50, opacity: 0, scale: 0.95 },
      { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: "back.out(1.2)" },
      "-=0.2"
    );
  }
});

onUnmounted(() => {
  if (tl) {
    tl.kill();
  }
});
</script>

<template>
  <div class="experience" ref="experienceRef" id="experience">
    <NotchSection class="experience-notch-start" />
    <NotchSection class="experience-notch-end" />
    
    <div class="grid">
      <div class="experience-title">
        <Banner class="experience-title-banner" copy="Background" size="sm" animated />
        <h2 class="experience-title-copy">Experience & Education</h2>
      </div>
    </div>
    
    <div class="grid experience-content">
      <div class="exp-column">
        <h3 class="exp-column-title">Education</h3>
        <div class="exp-list">
          <div v-for="edu in education" :key="edu.school" class="exp-card">
            <div class="exp-card-header">
              <h4 class="exp-card-title">{{ edu.school }}</h4>
              <span class="exp-card-date">{{ edu.date }}</span>
            </div>
            <p class="exp-card-degree">{{ edu.degree }}</p>
            <p class="exp-card-location">{{ edu.location }} | {{ edu.gpa }}</p>
          </div>
        </div>
      </div>
      
      <div class="exp-column">
        <h3 class="exp-column-title">Competitive Programming</h3>
        <div class="exp-list">
          <div v-for="stat in cpStats" :key="stat.platform" class="exp-card">
            <h4 class="exp-card-title">{{ stat.platform }}</h4>
            <p class="exp-card-degree">{{ stat.details }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.experience {
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  gap: var(--space-xl);
  padding-left: var(--space-outer);
  padding-right: var(--space-outer);
  background-color: var(--color-background-400); // Or use beige depending on theme
  min-height: 80vh;
  padding-top: 96px;
  padding-bottom: 96px;

  @include mixins.mq("md") {
    padding-top: 144px;
    padding-bottom: 144px;
    gap: var(--space-xxl);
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
      color: var(--color-background-400);
      --icon-color: var(--color-background-400);
    }

    &-end {
      position: absolute;
      bottom: 0;
      left: 0;
      color: var(--color-beige-400); // blend with whatever is below
      --icon-color: var(--color-beige-400);
    }
  }
  
  &-content {
    grid-column: 1 / 13;
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-xl);
    
    @include mixins.mq("md") {
      grid-template-columns: 1fr 1fr;
    }
    
    @include mixins.mq("lg") {
      grid-column: 3 / 11;
    }
  }
}

.exp-column {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  
  &-title {
    font-size: var(--font-size-title-sm);
    font-weight: 700;
    color: var(--color-text-400);
    margin-bottom: var(--space-md);
  }
}

.exp-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.exp-card {
  background-color: var(--color-background-300);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: var(--radius-xl);
  padding: var(--space-xl);
  
  &-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-direction: column;
    margin-bottom: var(--space-xs);
    
    @include mixins.mq("sm") {
      flex-direction: row;
      align-items: center;
    }
  }
  
  &-title {
    font-size: var(--font-size-body-xl);
    font-weight: 600;
    color: var(--color-text-400);
  }
  
  &-date {
    font-size: var(--font-size-body-sm);
    color: var(--color-text-200);
    font-family: var(--font-mono);
  }
  
  &-degree {
    font-size: var(--font-size-body-md);
    color: var(--color-text-300);
    margin-bottom: var(--space-xs);
  }
  
  &-location {
    font-size: var(--font-size-body-sm);
    color: var(--color-text-200);
  }
}
</style>
