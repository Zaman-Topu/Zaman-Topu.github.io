<template>
  <div class="max-w-3xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
    <NuxtLink to="/posts" class="text-sm text-sky-900 dark:text-sky-400 hover:underline mb-4 inline-block">&larr; Back to posts</NuxtLink>
    <h1 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">{{ page?.title }}</h1>
    <p class="text-gray-500 dark:text-gray-400 mb-6">{{ page?.description }}</p>
    <div class="prose prose-slate dark:prose-invert max-w-none">
      <ContentRenderer v-if="page" :value="page" />
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug
const { data: page } = await useAsyncData('post-' + slug, () =>
  queryCollection('content').path('/posts/' + slug).first()
)
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })
}
</script>