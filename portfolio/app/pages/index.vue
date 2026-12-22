<template>
  <div>
    <!-- HERO -->
    <section class="bg-white dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-4 md:gap-8 xl:gap-20 md:items-center">
          <div>
            <h1 class="block text-3xl font-bold text-gray-800 sm:text-4xl lg:text-6xl lg:leading-tight dark:text-white">Toufique Zaman Topu</h1>
            <p class="mt-3 text-lg text-gray-800 dark:text-neutral-400">Cybersecurity researcher, ethical hacker and founder of Bug Mohol. I find what systems hide — web, OSINT, bug bounty and field notes in Bengali.</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <a href="https://bugmohol.com" target="_blank" class="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-sky-900 hover:bg-sky-800 rounded-lg dark:bg-sky-700 dark:hover:bg-sky-600">
                Bug Mohol <i class="fa-solid fa-arrow-up-right-from-square ml-2"></i>
              </a>
              <a href="https://github.com/Zaman-Topu" target="_blank" class="inline-flex items-center px-5 py-2.5 text-sm font-medium text-gray-900 bg-white border border-gray-200 hover:bg-gray-100 rounded-lg dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700">
                GitHub <i class="fa-brands fa-github ml-2"></i>
              </a>
            </div>
          </div>
          <div class="relative ms-4">
            <img class="w-full rounded-md" src="/photo.jpg" alt="Toufique Zaman Topu">
            <div class="absolute inset-0 -z-[1] bg-gradient-to-tr from-gray-200 via-white/0 to-white/0 size-full rounded-md mt-4 -mb-4 me-4 -ms-4 lg:mt-6 lg:-mb-6 lg:me-6 lg:-ms-6 dark:from-neutral-800 dark:via-neutral-900/0 dark:to-neutral-900/0"></div>
            <div class="absolute bottom-0 start-0">
              <svg class="w-2/3 ms-auto h-auto text-white dark:text-neutral-900" width="630" height="451" viewBox="0 0 630 451" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="531" y="352" width="99" height="99" fill="currentColor"></rect>
                <rect x="140" y="352" width="106" height="99" fill="currentColor"></rect>
                <rect x="482" y="402" width="64" height="49" fill="currentColor"></rect>
                <rect x="433" y="402" width="63" height="49" fill="currentColor"></rect>
                <rect x="384" y="352" width="49" height="50" fill="currentColor"></rect>
                <rect x="531" y="328" width="50" height="50" fill="currentColor"></rect>
                <rect x="99" y="303" width="49" height="58" fill="currentColor"></rect>
                <rect x="99" y="352" width="49" height="50" fill="currentColor"></rect>
                <rect x="99" y="392" width="49" height="59" fill="currentColor"></rect>
                <rect x="44" y="402" width="66" height="49" fill="currentColor"></rect>
                <rect x="234" y="402" width="62" height="49" fill="currentColor"></rect>
                <rect x="334" y="303" width="50" height="49" fill="currentColor"></rect>
                <rect x="581" width="49" height="49" fill="currentColor"></rect>
                <rect x="581" width="49" height="64" fill="currentColor"></rect>
                <rect x="482" y="123" width="49" height="49" fill="currentColor"></rect>
                <rect x="507" y="124" width="49" height="24" fill="currentColor"></rect>
                <rect x="531" y="49" width="99" height="99" fill="currentColor"></rect>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- BLOG -->
    <section id="blog" class="bg-white dark:bg-gray-900">
      <div class="items-center py-8 px-4 mx-auto max-w-screen-xl lg:py-12 lg:px-6">
        <h1 class="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl dark:text-white">Read My <span class="underline underline-offset-3 decoration-8 decoration-sky-600 dark:decoration-blue-600">Blog</span></h1>
        <p class="text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400">Exploring security, OSINT and the web — one post at a time.</p>
        <div class="mt-2">
          <span class="bg-blue-100 text-blue-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">Cybersecurity</span>
          <span class="bg-red-100 text-red-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">OSINT</span>
          <span class="bg-green-100 text-green-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-green-900 dark:text-green-300">Bug Bounty</span>
        </div>
        <div class="mt-10 border-t border-slate-100 lg:mt-12">
          <section class="scroll-mt-12 py-10">
            <h3 class="text-base font-semibold text-slate-950 dark:text-slate-300 mb-2">English <NuxtLink to="/posts" class="px-2 text-white dark:text-black bg-sky-950 rounded dark:bg-slate-300">Posts</NuxtLink></h3>
            <div class="col-span-3 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 md:grid-cols-3 xl:gap-x-8">
              <div v-for="post in posts" :key="post.path" class="relative -mx-5 mt-2 ring-1 bg-slate-50 drop-shadow-md dark:bg-slate-700/25 ring-slate-900/5 sm:mx-0 sm:rounded-2xl">
                <div class="flex-col px-5 py-8 sm:rounded-2xl">
                  <span class="bg-gray-100 text-gray-800 border border-gray-500 text-xs font-medium inline-flex items-center px-2.5 py-0.5 rounded-md dark:bg-gray-700 dark:text-sky-300 mb-2">{{ post.tag || 'Post' }}</span>
                  <NuxtLink :to="post.path" class="">
                    <h5 class="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white hover:text-sky-500 dark:hover:text-sky-400">{{ post.title }}</h5>
                  </NuxtLink>
                  <p class="mb-3 font-normal text-gray-500 dark:text-gray-400">{{ post.description }}</p>
                  <NuxtLink :to="post.path" class="inline-flex items-center font-semibold text-sky-950 dark:text-slate-300 hover:underline">
                    <span>Read More</span> <i class="fa-solid fa-chevron-right ml-2 text-sky-950 dark:text-white text-xs"></i>
                  </NuxtLink>
                </div>
              </div>
            </div>
            <div class="mt-8 text-center">
              <NuxtLink to="/posts" class="text-gray-600 bg-white-100 hover:bg-gray-100 border border-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white dark:border-gray-600 font-medium rounded-lg text-base px-6 py-2.5 text-center inline-flex justify-center items-center">See More</NuxtLink>
            </div>
          </section>
        </div>
      </div>
    </section>

    <!-- WORK -->
    <section id="work" class="bg-white dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <h1 class="mb-4 text-4xl font-extrabold leading-none tracking-tight text-gray-900 md:text-5xl dark:text-white">Building Products with <span class="underline underline-offset-3 decoration-8 decoration-sky-600 dark:decoration-blue-600">Software</span></h1>
        <p class="text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400">Turning ideas into tools for defenders and learners, one line of code at a time.</p>
        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="p in projects" :key="p.title" class="relative ring-1 bg-slate-50 drop-shadow-md dark:bg-slate-700/25 ring-slate-900/5 rounded-2xl p-6">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white">{{ p.title }}</h3>
            <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{{ p.desc }}</p>
            <a :href="p.link" target="_blank" class="mt-4 inline-flex items-center text-sm font-semibold text-sky-950 dark:text-slate-300 hover:underline">
              {{ p.cta }} <i :class="p.icon" class="ml-1"></i>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- RESEARCH -->
    <section id="research" class="bg-white dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <h2 class="mb-4 text-3xl font-bold text-gray-900 dark:text-white">Research &amp; Investigation</h2>
        <p class="text-lg text-gray-500 dark:text-gray-400 max-w-3xl">I lead the research wing of Bug Mohol — the Bug Mohol Investigation Bureau (BIB) — and publish OSINT tooling and field notes. I am an SSC 2027 candidate and use Arch Linux as my daily driver.</p>
        <div class="mt-6 flex flex-wrap gap-2">
          <span v-for="s in skills" :key="s" class="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">{{ s }}</span>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section id="contact" class="bg-white dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <h2 class="mb-4 text-3xl font-bold text-gray-900 dark:text-white">Get in touch</h2>
        <p class="text-lg text-gray-500 dark:text-gray-400">Open to collaboration, responsible disclosure and interesting problems.</p>
        <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <a href="mailto:topu7252@gmail.com" class="ring-1 bg-slate-50 dark:bg-slate-700/25 ring-slate-900/5 rounded-2xl p-5 hover:ring-sky-500 transition">
            <div class="text-sm font-semibold text-gray-900 dark:text-white"><i class="fa-solid fa-envelope mr-2"></i>Email</div>
            <div class="mt-1 text-sm text-gray-500 dark:text-gray-400">topu7252@gmail.com</div>
          </a>
          <a href="https://t.me/anonymousnexus" target="_blank" class="ring-1 bg-slate-50 dark:bg-slate-700/25 ring-slate-900/5 rounded-2xl p-5 hover:ring-sky-500 transition">
            <div class="text-sm font-semibold text-gray-900 dark:text-white"><i class="fa-brands fa-telegram mr-2"></i>Telegram</div>
            <div class="mt-1 text-sm text-gray-500 dark:text-gray-400">@anonymousnexus</div>
          </a>
          <a href="https://github.com/Zaman-Topu" target="_blank" class="ring-1 bg-slate-50 dark:bg-slate-700/25 ring-slate-900/5 rounded-2xl p-5 hover:ring-sky-500 transition">
            <div class="text-sm font-semibold text-gray-900 dark:text-white"><i class="fa-brands fa-github mr-2"></i>GitHub</div>
            <div class="mt-1 text-sm text-gray-500 dark:text-gray-400">github.com/Zaman-Topu</div>
          </a>
        </div>
      </div>
    </section>

    <!-- BN -->
    <section id="bn" class="bg-white dark:bg-gray-900 font-bangla">
      <div class="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <h2 class="mb-4 text-3xl font-bold text-gray-900 dark:text-white">বাংলা</h2>
        <p class="text-lg text-gray-500 dark:text-gray-400">বাংলায় সাইবার সিকিউরিটি, ওএসআইএনটি ও প্রযুক্তি নিয়ে লেখালেখি ও ভিডিও — Bug Mohol প্ল্যাটফর্মে।</p>
        <NuxtLink to="/bn/posts" class="mt-4 inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-sky-900 hover:bg-sky-800 rounded-lg">বাংলা পোস্ট <i class="fa-solid fa-arrow-up-right-from-square ml-2"></i></NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { data: posts } = await useAsyncData('home-posts', () =>
  queryCollection('content').where('path', 'LIKE', '/posts/%').order('date', 'DESC').limit(6).all()
)

const projects = [
  { title: 'Bug Mohol', desc: 'Bengali cybersecurity, AI and tech platform. Founded August 2024.', link: 'https://bugmohol.com', cta: 'Live', icon: 'fa-solid fa-arrow-up-right-from-square', tag: 'Live' },
  { title: 'NexusOSINT', desc: 'Python 3.10+ OSINT toolkit with ~20 modules, dossier reports and an interactive relationship graph.', link: 'https://github.com/Zaman-Topu/Nexus-Osint', cta: 'GitHub', icon: 'fa-brands fa-github' },
  { title: 'BUG TV (Ip-tv-Collection)', desc: 'Automated IPTV aggregator with a web player and Android TV app.', link: 'https://github.com/Zaman-Topu/Ip-tv-Collection', cta: 'GitHub', icon: 'fa-brands fa-github' },
  { title: 'Personal portfolio & blog', desc: 'Static site with English/Bengali toggle, search and CTF write-ups.', link: 'https://zaman-topu.is-a.dev/', cta: 'Live', icon: 'fa-solid fa-arrow-up-right-from-square' },
  { title: 'SSC-2027 Knowledge Hub', desc: 'Open-source study notes for SSC 2027 students in Bangladesh.', link: 'https://github.com/Zaman-Topu/SSC-2027-Knowledge-Hub', cta: 'GitHub', icon: 'fa-brands fa-github' },
  { title: 'Awesome-OSINT-List', desc: 'Curated OSINT tools for researchers and bug bounty hunters.', link: 'https://github.com/Zaman-Topu/Awesome-OSINT-List', cta: 'GitHub', icon: 'fa-brands fa-github' },
]

const skills = ['Burp Suite', 'Nmap', 'Metasploit', 'Wireshark', 'Nessus', 'Ghidra', 'Aircrack-ng', 'OWASP ZAP', 'Python', 'Bash', 'JavaScript', 'Linux', 'OWASP Top 10']
</script>