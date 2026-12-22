<template>
  <div class="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
    <h1 class="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl dark:text-white">Writings worth reading <span class="text-2xl">😎</span></h1>
    <p class="text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400 mb-8">Here I write about technology, cybersecurity, photography and many more.</p>
    <div class="flex gap-3 mb-8">
      <NuxtLink to="/posts" class="px-3 py-1.5 text-sm font-medium rounded-lg bg-sky-900 text-white dark:bg-sky-700">English</NuxtLink>
      <NuxtLink to="/bn/posts" class="px-3 py-1.5 text-sm font-medium rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700">বাংলা</NuxtLink>
    </div>
    <div class="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 md:grid-cols-3 xl:gap-x-8">
      <div v-for="post in posts" :key="post.path" class="relative -mx-5 mt-2 ring-1 bg-slate-50 drop-shadow-md dark:bg-slate-700/25 ring-slate-900/5 sm:mx-0 sm:rounded-2xl">
        <div class="flex-col px-5 py-8 sm:rounded-2xl">
          <span class="bg-gray-100 text-gray-800 border border-gray-500 text-xs font-medium inline-flex items-center px-2.5 py-0.5 rounded-md dark:bg-gray-700 dark:text-sky-300 mb-2">{{ post.tag || 'Post' }}</span>
          <NuxtLink :to="post.path">
            <h5 class="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white hover:text-sky-500 dark:hover:text-sky-400">{{ post.title }}</h5>
          </NuxtLink>
          <p class="mb-3 font-normal text-gray-500 dark:text-gray-400">{{ post.description }}</p>
          <NuxtLink :to="post.path" class="inline-flex items-center font-semibold text-sky-950 dark:text-slate-300 hover:underline">
            <span>Read More</span> <i class="fa-solid fa-chevron-right ml-2 text-sky-950 dark:text-white text-xs"></i>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { data: posts } = await useAsyncData('posts', () =>
  queryCollection('content').where('path', 'LIKE', '/posts/%').order('date', 'DESC').all()
)
</script>