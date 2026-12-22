<template>
  <div class="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
    <h1 class="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl dark:text-white">Building Products with <span class="underline underline-offset-3 decoration-8 decoration-sky-600 dark:decoration-blue-600">Software</span></h1>
    <p class="text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400 mb-10">Turning ideas into tools for defenders and learners, one line of code at a time.</p>
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="p in projects" :key="p.title" class="relative ring-1 bg-slate-50 drop-shadow-md dark:bg-slate-700/25 ring-slate-900/5 rounded-2xl p-6">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white">{{ p.title }}</h3>
        <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{{ p.desc }}</p>
        <a :href="p.link" target="_blank" class="mt-4 inline-flex items-center text-sm font-semibold text-sky-950 dark:text-slate-300 hover:underline">
          {{ p.cta }} <i :class="p.icon" class="ml-1"></i>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const projects = [
  { title: 'Bug Mohol', desc: 'Bengali cybersecurity, AI and tech platform. Founded August 2024.', link: 'https://bugmohol.com', cta: 'Live', icon: 'fa-solid fa-arrow-up-right-from-square' },
  { title: 'NexusOSINT', desc: 'Python 3.10+ OSINT toolkit with ~20 modules, dossier reports and an interactive relationship graph.', link: 'https://github.com/Zaman-Topu/Nexus-Osint', cta: 'GitHub', icon: 'fa-brands fa-github' },
  { title: 'BUG TV (Ip-tv-Collection)', desc: 'Automated IPTV aggregator with a web player and Android TV app.', link: 'https://github.com/Zaman-Topu/Ip-tv-Collection', cta: 'GitHub', icon: 'fa-brands fa-github' },
  { title: 'Personal portfolio & blog', desc: 'Static site with English/Bengali toggle, search and CTF write-ups.', link: 'https://zaman-topu.is-a.dev/', cta: 'Live', icon: 'fa-solid fa-arrow-up-right-from-square' },
  { title: 'SSC-2027 Knowledge Hub', desc: 'Open-source study notes for SSC 2027 students in Bangladesh.', link: 'https://github.com/Zaman-Topu/SSC-2027-Knowledge-Hub', cta: 'GitHub', icon: 'fa-brands fa-github' },
  { title: 'Awesome-OSINT-List', desc: 'Curated OSINT tools for researchers and bug bounty hunters.', link: 'https://github.com/Zaman-Topu/Awesome-OSINT-List', cta: 'GitHub', icon: 'fa-brands fa-github' },
]
</script>