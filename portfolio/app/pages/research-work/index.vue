<template>
  <div class="max-w-screen-xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
    <h2 class="mb-4 text-3xl font-bold text-gray-900 dark:text-white">Research &amp; Investigation</h2>
    <p class="text-lg text-gray-500 dark:text-gray-400 max-w-3xl">I lead the research wing of Bug Mohol — the Bug Mohol Investigation Bureau (BIB) — and publish OSINT tooling and field notes. I am an SSC 2027 candidate and use Arch Linux as my daily driver.</p>
    <div class="mt-6 flex flex-wrap gap-2">
      <span v-for="s in skills" :key="s" class="px-3 py-1 text-xs font-medium rounded-full bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">{{ s }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const skills = ['Burp Suite', 'Nmap', 'Metasploit', 'Wireshark', 'Nessus', 'Ghidra', 'Aircrack-ng', 'OWASP ZAP', 'Python', 'Bash', 'JavaScript', 'Linux', 'OWASP Top 10']
</script>