<template>
  <div class="min-h-screen flex flex-col">
    <nav class="sticky top-2 z-40 backdrop-blur m-auto w-11/12 lg:w-9/12 rounded-2xl flex-none transition-colors duration-500 lg:z-50 lg:border-b lg:border-slate-900/10 dark:border-slate-50/[0.06] bg-slate-100/75 supports-backdrop-blur:bg-white/95 dark:bg-slate-900/75">
      <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-3">
        <NuxtLink to="/" class="flex items-center">
          <img src="/photo.jpg" class="h-8 mr-3 rounded-full" alt="Toufique Zaman Topu">
          <span id="head-logo" class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">topu</span>
        </NuxtLink>
        <div class="flex md:order-2 items-center gap-1">
          <button @click="toggleColorMode" type="button" class="text-gray-500 inline-flex items-center justify-center dark:text-gray-400 hover:bg-gray-100 w-10 h-10 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5">
            <i :class="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"></i>
            <span class="sr-only">Toggle dark mode</span>
          </button>
          <a href="https://github.com/Zaman-Topu" target="_blank" class="hidden sm:inline-flex items-center justify-center text-gray-500 w-10 h-10 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5 mr-1">
            <i class="fa-brands fa-github fa-lg"></i><span class="sr-only">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/zaman-topu/" target="_blank" class="hidden sm:inline-flex items-center justify-center text-gray-500 w-10 h-10 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5 mr-1">
            <i class="fa-brands fa-linkedin fa-lg"></i><span class="sr-only">LinkedIn</span>
          </a>
          <button @click="mobileOpen = !mobileOpen" type="button" class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="navbar-cta" :aria-expanded="mobileOpen">
            <span class="sr-only">Open main menu</span>
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
        <div :class="mobileOpen ? '' : 'hidden'" class="items-center justify-between w-full md:flex md:w-auto md:order-1" id="navbar-cta">
          <ul class="flex flex-col font-medium p-4 md:p-0 mt-4 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0">
            <li><NuxtLink to="/" class="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700 font-semibold">Home</NuxtLink></li>
            <li><NuxtLink to="/posts" class="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700 font-semibold">Blog</NuxtLink></li>
            <li><NuxtLink to="/projects" class="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700 font-semibold">Work</NuxtLink></li>
            <li><NuxtLink to="/shots" class="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700 font-semibold">Shots</NuxtLink></li>
            <li><NuxtLink to="/research-work" class="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700 font-semibold">Research</NuxtLink></li>
            <li><NuxtLink to="/bn/posts" class="block py-2 pl-3 pr-4 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700 font-semibold font-bangla">ব্লগ</NuxtLink></li>
          </ul>
        </div>
      </div>
    </nav>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="bg-white dark:bg-gray-900 border-t border-slate-200 dark:border-slate-700">
      <div class="max-w-screen-xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <span class="text-sm text-gray-500 dark:text-gray-400">© 2026 Toufique Zaman Topu</span>
        <div class="flex gap-4 text-gray-500 dark:text-gray-400">
          <a href="https://github.com/Zaman-Topu" target="_blank" class="hover:text-sky-600"><i class="fa-brands fa-github"></i></a>
          <a href="https://www.linkedin.com/in/zaman-topu/" target="_blank" class="hover:text-sky-600"><i class="fa-brands fa-linkedin"></i></a>
          <a href="https://t.me/anonymousnexus" target="_blank" class="hover:text-sky-600"><i class="fa-brands fa-telegram"></i></a>
          <a href="mailto:topu7252@gmail.com" class="hover:text-sky-600"><i class="fa-solid fa-envelope"></i></a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const colorMode = useColorMode()
const mobileOpen = ref(false)
const isDark = computed(() => colorMode.value === 'dark')
function toggleColorMode() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>