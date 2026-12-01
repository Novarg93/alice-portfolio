<script setup lang="ts">
import { onMounted, ref } from 'vue';
import PagePreloader from '../components/PagePreloader.vue';

defineProps<{ dialogOpen: boolean }>();
const loading = ref(true);
const mounted = ref(false);

onMounted(() => {
    mounted.value = true;
});
</script>

<template>
    <div class="contents">
        <PagePreloader v-if="loading" @ready="loading = false" />
        <div class="app" :inert="(mounted && loading) || dialogOpen">
            <slot />
        </div>
        <slot name="dialog" />
    </div>
</template>
