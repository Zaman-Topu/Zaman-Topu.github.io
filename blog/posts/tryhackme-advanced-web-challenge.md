---
title: "How I Solved TryHackMe's Advanced Web Challenge"
description: "A detailed walkthrough of exploiting SQL injection and privilege escalation in a complex web environment on TryHackMe."
keywords: "CTF, TryHackMe, SQL Injection, Privilege Escalation, Web Security"
date: "February 10, 2026"
read_time: "5 min read"
category_slug: "ctf"
category_name: "CTF Writeup"
lang: "en"
---

<h2>Introduction</h2>
<p>
    Recently, I took on the "Advanced Web Challenge" room on TryHackMe. This room was rated as hard
    and
    focused heavily on manual web exploitation techniques rather than automated scanning. In this
    writeup,
    I'll walk you through my methodology for finding the initial foothold and escalating privileges to
    root.
</p>

<h2>Initial Reconnaissance</h2>
<p>
    After deploying the machine and getting the IP address, I started with my standard Nmap scan to
    identify open ports and services.
</p>

<div class="code-block">
    <pre><code>nmap -sC -sV -p- -T4 10.10.x.x</code></pre>
</div>

<p>
    The scan revealed two open ports:
</p>
<ul>
    <li><strong>Port 22:</strong> SSH (OpenSSH 8.2p1)</li>
    <li><strong>Port 80:</strong> HTTP (Apache/2.4.41)</li>
</ul>

<div class="alert-box info">
    <i class="bi bi-info-circle"></i>
    <div>
        <strong>Pro Tip:</strong>
        <span>Always run a full port scan (-p-) in CTFs. Sometimes custom web servers or hidden
            services are running on high, non-standard ports.</span>
    </div>
</div>

<h2>Web Exploitation: Finding the SQLi</h2>
<p>
    Navigating to port 80, I found a custom-built product showcase website. The site had a search
    functionality that immediately caught my eye.
</p>
<p>
    I intercepted the search request using Burp Suite and sent a simple single quote (<code>'</code>)
    in the <code>query</code> parameter. The application returned a verbose database error!
</p>

<div class="code-block">
    <pre><code>Error: syntax error at or near "'"
LINE 1: SELECT * FROM products WHERE name LIKE '%'%'</code></pre>
</div>

<p>
    This confirmed it was PostgreSQL. I then crafted a UNION-based payload to extract the database
    version and eventually dumped the users table.
</p>

<h2>Gaining Initial Access</h2>
<p>
    Inside the <code>users</code> table, I found an admin hash. I saved the hash to a file and fired
    up Hashcat.
</p>

<div class="code-block">
    <pre><code>hashcat -m 3200 hash.txt rockyou.txt</code></pre>
</div>

<div class="alert-box success">
    <i class="bi bi-check-circle"></i>
    <div>
        <strong>Success!</strong>
        <span>The hash cracked within seconds, revealing the password: <code>supersecretadmin123</code>.</span>
    </div>
</div>

<p>
    Using these credentials, I logged into the admin panel on the website. I found an upload feature
    that allowed me to upload a PHP reverse shell, granting me initial access as the
    <code>www-data</code> user.
</p>

<h2>Privilege Escalation</h2>
<p>
    Once on the box, I ran LinPEAS to hunt for privilege escalation vectors. I noticed a custom SUID
    binary that was owned by root.
</p>
<p>
    By analyzing the binary with <code>strings</code>, I saw it was calling a system command without
    an absolute path. I exploited this by manipulating the <code>$PATH</code> variable and creating a
    fake executable that spawned a root shell.
</p>

<h2>Conclusion</h2>
<p>
    This room was a fantastic exercise in manual SQL injection and understanding how misconfigured SUID
    binaries can lead to total system compromise. It reinforced the importance of input sanitization
    and secure coding practices.
</p>
