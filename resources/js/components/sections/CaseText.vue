<script setup lang="ts">
import { computed } from 'vue';
import { formatText } from '../../data/typography';

const props = defineProps<{ text: string }>();
const parts = computed(() => formatText(props.text).split(/<\/?b>/g));
</script>

<template>
    <span class="case-text">
        <template v-for="(part, index) in parts" :key="index">
            <strong v-if="index % 2">{{ part }}</strong>
            <template v-else>{{ part }}</template>
        </template>
    </span>
</template>
