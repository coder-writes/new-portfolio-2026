<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "../../../components/Link.vue";
import Close from "../../../components/icons/Close.vue";

const skillsRef = ref<HTMLElement | null>(null);
const titleRef = ref<HTMLElement | null>(null);
const categoryRefs = ref<HTMLElement[]>([]);

const categories = [
  {
    title: "Frontend Development",
    skills: ["React", "Javascript", "Tailwind CSS", "HTML5", "CSS3", "Vue 3"]
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "GraphQL", "JWT"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Git", "Linux", "Postman", "NGINX", "PM2", "Cloudflare"]
  },
  {
    title: "Tools & Technologies",
    skills: ["VS Code", "Webpack", "Redux", "Firebase", "Vercel", "Vite"]
  }
];

onMounted(() => {
  if (skillsRef.value) {
    const tl = gsap.timeline();
    if (titleRef.value) {
      tl.fromTo(
        titleRef.value,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );
    }
    
    if (categoryRefs.value.length > 0) {
      tl.fromTo(
        categoryRefs.value,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
        "-=0.3"
      );
    }
  }
});

onUnmounted(() => {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
});
</script>

<template>
  <div class="skills" ref="skillsRef">
    <div class="skills-header">
      <Link to="/" class="skills-close children-unclickable" data-cursor="circle-white" data-sound="hover">
        <Close />
      </Link>
    </div>
    
    <div class="skills-content grid">
      <div class="skills-content-inner">
        <h1 class="skills-title" ref="titleRef">Technical Skills</h1>
        
        <div class="skills-grid">
          <div 
            v-for="category in categories" 
            :key="category.title" 
            class="skills-category"
            ref="categoryRefs"
          >
            <h2 class="skills-category-title">{{ category.title }}</h2>
            <div class="skills-list">
              <div 
                v-for="skill in category.skills" 
                :key="skill"
                class="skills-item"
              >
                {{ skill }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.skills {
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100lvh;
  background-color: var(--color-beige-400);
  overflow-y: auto;
  overflow-x: hidden;
  padding-bottom: var(--space-xxxl);
  pointer-events: auto;
  
  /* Custom scrollbar for webkit */
  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-track {
    background: var(--color-beige-400); 
  }
  &::-webkit-scrollbar-thumb {
    background: var(--color-grayscale-500); 
    border-radius: 10px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: var(--color-gray-400); 
  }
  
  &-header {
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    justify-content: flex-end;
    padding: var(--space-outer);
    pointer-events: none;
    
    .skills-close {
      pointer-events: auto;
      width: 56px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background-color: var(--color-white-400);
      color: var(--color-text-400);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
      border: 1px solid rgba(0,0,0,0.03);
      transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
      
      svg {
        width: 24px;
        height: 24px;
        transition: transform 0.4s ease;
      }
      
      &:hover {
        background-color: var(--color-orange-400);
        color: var(--color-white-400);
        transform: scale(1.05);
        box-shadow: 0 10px 25px rgba(255, 132, 0, 0.2);
        
        svg {
          transform: rotate(90deg);
        }
      }
    }
  }
  
  &-content {
    align-items: flex-start;
    padding-top: var(--space-xl);
    
    &-inner {
      grid-column: 1 / 13;
      padding: 0 var(--space-outer);
      max-width: 1200px;
      margin: 0 auto;
      
      @include mixins.mq("md") {
        grid-column: 2 / 12;
      }
      
      @include mixins.mq("lg") {
        grid-column: 3 / 11;
      }
    }
  }
  
  &-title {
    font-size: var(--font-size-title-md);
    font-weight: 800;
    margin-bottom: var(--space-xxl);
    color: var(--color-text-400);
    letter-spacing: -0.02em;
    
    @include mixins.mq("md") {
      font-size: var(--font-size-title-lg);
    }
  }
  
  &-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: var(--space-xl);
    
    @include mixins.mq("md") {
      grid-template-columns: repeat(2, 1fr);
      gap: var(--space-xxl);
    }
  }
  
  &-category {
    background-color: var(--color-white-400);
    border-radius: var(--radius-xl);
    padding: var(--space-xxl);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.03), 0 1px 3px rgba(0, 0, 0, 0.02);
    border: 1px solid rgba(0, 0, 0, 0.02);
    transition: transform 0.4s var(--ease-power2-out), box-shadow 0.4s var(--ease-power2-out);
    display: flex;
    flex-direction: column;
    
    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 30px 60px rgba(0, 0, 0, 0.05), 0 4px 12px rgba(0, 0, 0, 0.03);
    }
    
    &-title {
      font-size: var(--font-size-xl);
      font-weight: 700;
      margin-bottom: var(--space-xl);
      color: var(--color-text-400);
      display: flex;
      align-items: center;
      
      &::before {
        content: "";
        display: inline-block;
        width: 12px;
        height: 12px;
        background-color: var(--color-orange-400);
        border-radius: 50%;
        margin-right: 12px;
      }
    }
  }
  
  &-list {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: auto;
  }
  
  &-item {
    padding: 10px 20px;
    background-color: var(--color-beige-400);
    border-radius: 100px;
    font-size: var(--font-size-sm);
    font-weight: 600;
    color: var(--color-text-400);
    transition: all 0.3s ease;
    border: 1px solid transparent;
    cursor: default;
    
    &:hover {
      background-color: var(--color-white-400);
      border-color: var(--color-grayscale-500);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
      color: var(--color-orange-400);
    }
  }
}
</style>
