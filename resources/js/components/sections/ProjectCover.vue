<script setup lang="ts">
import { onBeforeUnmount, useTemplateRef } from 'vue';

defineProps<{ src: string; alt: string; reel?: { src: string; poster: string } }>();

const video = useTemplateRef<HTMLVideoElement>('video');

onBeforeUnmount(() => video.value?.pause());
</script>

<template>
    <span class="cover shot" :class="{ reel }">
        <video
            v-if="reel"
            ref="video"
            class="pointer-events-none"
            :src="reel.src"
            :poster="reel.poster"
            autoplay
            muted
            loop
            playsinline
            preload="auto"
            disablepictureinpicture
            aria-label="Промо-ролик проекта"
        ></video>
        <img v-else :src="src" :alt="alt" width="832" height="340" />
    </span>
</template>
