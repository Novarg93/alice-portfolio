<script setup lang="ts">
import { projectIds, projects } from '../../data/projects';
import type { ProjectId } from '../../data/projects';

const emit = defineEmits<{ open: [project: ProjectId] }>();
</script>

<template>
    <div class="sheet project-list">
        <button
            v-for="(id, index) in projectIds"
            :key="id"
            type="button"
            class="project-card"
            :class="{ 'project-card-wide': index === projectIds.length - 1 }"
            @click="emit('open', id)"
        >
            <span class="project-card-image">
                <img :src="projects[id].cardCover ?? projects[id].cover" alt="" decoding="async" />
            </span>
            <span class="project-card-caption">
                <span class="project-card-title">{{ projects[id].label }}</span>
                <span class="project-card-arrow" aria-hidden="true">
                    <svg viewBox="0 0 20 20" fill="none">
                        <path
                            d="M6 14 14 6m-6.5 0H14v6.5"
                            stroke="currentColor"
                            stroke-width="1.6"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </span>
            </span>
        </button>
    </div>
</template>
