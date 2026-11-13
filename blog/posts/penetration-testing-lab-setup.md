---
title: "পেনিট্রেশন টেস্টিং ল্যাব সেটআপ"
description: "VirtualBox এবং Kali Linux ব্যবহার করে নিজের পেনিট্রেশন টেস্টিং ল্যাব তৈরির সম্পূর্ণ বাংলা গাইড।"
keywords: "Pentesting, Kali Linux, VirtualBox, Hacking Lab, পেনিট্রেশন টেস্টিং, হ্যাকিং ল্যাব"
date: "১৫ ফেব্রুয়ারি, ২০২৬"
read_time: "১০ মিনিট"
category_slug: "tutorial"
category_name: "টিউটোরিয়াল"
lang: "bn"
---

<h2 data-bn="কেন নিজের ল্যাব প্রয়োজন?" data-en="Why do you need your own lab?">কেন নিজের ল্যাব
    প্রয়োজন?</h2>
<p data-bn="সাইবার নিরাপত্তা এবং এথিক্যাল হ্যাকিং শেখার জন্য প্র্যাকটিস অত্যন্ত গুরুত্বপূর্ণ। কিন্তু ইন্টারনেটে যেকোনো ওয়েবসাইটে অনুমতি ছাড়া হ্যাকিং চেষ্টা করা বেআইনি এবং শাস্তিযোগ্য অপরাধ। তাই নিজের একটি নিরাপদ পরিবেশ বা 'ল্যাব' তৈরি করা প্রয়োজন যেখানে আপনি স্বাধীনভাবে প্র্যাকটিস করতে পারবেন।"
    data-en="Practice is crucial for learning cybersecurity and ethical hacking. But attempting to hack any website on the internet without permission is illegal and punishable. Therefore, you need to create a safe environment or 'lab' where you can practice freely.">
    সাইবার নিরাপত্তা এবং এথিক্যাল হ্যাকিং শেখার জন্য প্র্যাকটিস অত্যন্ত গুরুত্বপূর্ণ। কিন্তু
    ইন্টারনেটে যেকোনো ওয়েবসাইটে অনুমতি ছাড়া হ্যাকিং চেষ্টা করা বেআইনি এবং শাস্তিযোগ্য অপরাধ। তাই
    নিজের একটি নিরাপদ পরিবেশ বা 'ল্যাব' তৈরি করা প্রয়োজন যেখানে আপনি স্বাধীনভাবে প্র্যাকটিস করতে
    পারবেন।
</p>

<div class="alert-box info">
    <i class="bi bi-info-circle"></i>
    <div>
        <strong data-bn="মনে রাখবেন:" data-en="Remember:">মনে রাখবেন:</strong>
        <span data-bn="শুধুমাত্র নিজের ল্যাবে বা অনুমতি সাপেক্ষে হ্যাকিং প্র্যাকটিস করবেন।"
            data-en="Only practice hacking in your own lab or with permission.">
            শুধুমাত্র নিজের ল্যাবে বা অনুমতি সাপেক্ষে হ্যাকিং প্র্যাকটিস করবেন।
        </span>
    </div>
</div>

<h2 data-bn="কী কী লাগবে?" data-en="Requirements">কী কী লাগবে?</h2>
<ul>
    <li data-bn="একটি কম্পিউটার (ল্যাপটপ বা ডেস্কটপ)" data-en="A computer (laptop or desktop)">একটি
        কম্পিউটার (ল্যাপটপ বা ডেস্কটপ)</li>
    <li data-bn="নূন্যতম 8GB RAM (16GB হলে ভালো)" data-en="Minimum 8GB RAM (16GB recommended)">নূন্যতম
        8GB RAM (16GB হলে ভালো)</li>
    <li data-bn="অন্তত 50GB ফাকা স্টোরেজ" data-en="At least 50GB free storage">অন্তত 50GB ফাকা স্টোরেজ
    </li>
    <li data-bn="ভার্চুয়ালাইজেশন সফটওয়্যার (VirtualBox)"
        data-en="Virtualization software (VirtualBox)">ভার্চুয়ালাইজেশন সফটওয়্যার (VirtualBox)</li>
    <li data-bn="অ্যাটাকার মেশিন (Kali Linux)" data-en="Attacker machine (Kali Linux)">অ্যাটাকার মেশিন
        (Kali Linux)</li>
    <li data-bn="টার্গেট মেশিন (Metasploitable 2)" data-en="Target machine (Metasploitable 2)">টার্গেট
        মেশিন (Metasploitable 2)</li>
</ul>

<h2 data-bn="ধাপ ১: VirtualBox ইনস্টল করা" data-en="Step 1: Installing VirtualBox">ধাপ ১: VirtualBox
    ইনস্টল করা</h2>
<p data-bn="VirtualBox একটি ফ্রি এবং ওপেন-সোর্স ভার্চুয়ালাইজেশন সফটওয়্যার। এটি আপনাকে একই কম্পিউটারের ভেতরে একাধিক আলাদা অপারেটিং সিস্টেম চালানোর সুবিধা দেয়।"
    data-en="VirtualBox is a free and open-source virtualization software. It allows you to run multiple separate operating systems within the same computer.">
    VirtualBox একটি ফ্রি এবং ওপেন-সোর্স ভার্চুয়ালাইজেশন সফটওয়্যার। এটি আপনাকে একই কম্পিউটারের ভেতরে
    একাধিক আলাদা অপারেটিং সিস্টেম চালানোর সুবিধা দেয়।
</p>
<ol>
    <li data-bn="প্রথমে virtualbox.org থেকে আপনার অপারেটিং সিস্টেম অনুযায়ী লেটেস্ট ভার্সন ডাউনলোড করুন।"
        data-en="First, download the latest version for your OS from virtualbox.org.">প্রথমে
        virtualbox.org থেকে আপনার অপারেটিং সিস্টেম অনুযায়ী লেটেস্ট ভার্সন ডাউনলোড করুন।</li>
    <li data-bn="ডাউনলোড করা ফাইলটি ওপেন করে সাধারণ সফটওয়্যারের মতো 'Next' দিয়ে ইনস্টল করে নিন।"
        data-en="Open the downloaded file and install it by clicking 'Next' like normal software.">
        ডাউনলোড করা ফাইলটি ওপেন করে সাধারণ সফটওয়্যারের মতো 'Next' দিয়ে ইনস্টল করে নিন।</li>
</ol>

<h2 data-bn="ধাপ ২: Kali Linux সেটআপ" data-en="Step 2: Kali Linux Setup">ধাপ ২: Kali Linux সেটআপ</h2>
<p data-bn="Kali Linux হলো এথিক্যাল হ্যাকারদের জন্য তৈরি করা একটি বিশেষ লিনাক্স ডিস্ট্রিবিউশন। এতে হ্যাকিংয়ের জন্য প্রয়োজনীয় প্রায় সব টুল আগে থেকেই ইনস্টল করা থাকে।"
    data-en="Kali Linux is a special Linux distribution made for ethical hackers. It comes pre-installed with almost all the tools required for hacking.">
    Kali Linux হলো এথিক্যাল হ্যাকারদের জন্য তৈরি করা একটি বিশেষ লিনাক্স ডিস্ট্রিবিউশন। এতে
    হ্যাকিংয়ের জন্য প্রয়োজনীয় প্রায় সব টুল আগে থেকেই ইনস্টল করা থাকে।
</p>
<ol>
    <li data-bn="kali.org/get-kali/ থেকে 'Virtual Machines' অপশন সিলেক্ট করুন।"
        data-en="Select the 'Virtual Machines' option from kali.org/get-kali/.">kali.org/get-kali/
        থেকে 'Virtual Machines' অপশন সিলেক্ট করুন।</li>
    <li data-bn="VirtualBox এর জন্য তৈরি করা 64-bit ইমেজটি ডাউনলোড করুন।"
        data-en="Download the 64-bit image made for VirtualBox.">VirtualBox এর জন্য তৈরি করা 64-bit
        ইমেজটি ডাউনলোড করুন।</li>
    <li data-bn="ডাউনলোড শেষে ফাইলটি আনজিপ করুন এবং .vbox ফাইলে ডাবল ক্লিক করুন। এটি স্বয়ংক্রিয়ভাবে VirtualBox এ যুক্ত হয়ে যাবে।"
        data-en="After downloading, unzip the file and double-click the .vbox file. It will automatically be added to VirtualBox.">
        ডাউনলোড শেষে ফাইলটি আনজিপ করুন এবং .vbox ফাইলে ডাবল ক্লিক করুন। এটি স্বয়ংক্রিয়ভাবে
        VirtualBox এ যুক্ত হয়ে যাবে।</li>
</ol>

<div class="alert-box warning">
    <i class="bi bi-exclamation-triangle"></i>
    <div>
        <strong data-bn="সতর্কতা:" data-en="Warning:">সতর্কতা:</strong>
        <span data-bn="Kali Linux চালানোর জন্য BIOS থেকে Virtualization Technology (VT-x/AMD-V) অন থাকতে হবে।"
            data-en="Virtualization Technology (VT-x/AMD-V) must be enabled in BIOS to run Kali Linux.">
            Kali Linux চালানোর জন্য BIOS থেকে Virtualization Technology (VT-x/AMD-V) অন থাকতে হবে।
        </span>
    </div>
</div>

<h2 data-bn="ধাপ ৩: টার্গেট মেশিন সেটআপ (Metasploitable 2)"
    data-en="Step 3: Target Machine Setup (Metasploitable 2)">ধাপ ৩: টার্গেট মেশিন সেটআপ
    (Metasploitable 2)</h2>
<p data-bn="Metasploitable 2 হলো এমন একটি লিনাক্স সিস্টেম যা ইচ্ছাকৃতভাবে দুর্বল করে তৈরি করা হয়েছে, যাতে নতুনরা এটি হ্যাক করে শিখতে পারে।"
    data-en="Metasploitable 2 is an intentionally vulnerable Linux system created so beginners can learn by hacking it.">
    Metasploitable 2 হলো এমন একটি লিনাক্স সিস্টেম যা ইচ্ছাকৃতভাবে দুর্বল করে তৈরি করা হয়েছে, যাতে
    নতুনরা এটি হ্যাক করে শিখতে পারে।
</p>
<ol>
    <li data-bn="ইন্টারনেট থেকে Metasploitable 2 এর জিপ ফাইলটি ডাউনলোড করুন (SourceForge বা অন্যান্য বিশ্বস্ত সোর্স থেকে)।"
        data-en="Download the Metasploitable 2 zip file from the internet (SourceForge or other trusted sources).">
        ইন্টারনেট থেকে Metasploitable 2 এর জিপ ফাইলটি ডাউনলোড করুন (SourceForge বা অন্যান্য বিশ্বস্ত
        সোর্স থেকে)।</li>
    <li data-bn="ফাইলটি আনজিপ করুন।" data-en="Unzip the file.">ফাইলটি আনজিপ করুন।</li>
    <li data-bn="VirtualBox ওপেন করে 'New' এ ক্লিক করুন।" data-en="Open VirtualBox and click 'New'.">
        VirtualBox ওপেন করে 'New' এ ক্লিক করুন।</li>
    <li data-bn="নাম দিন 'Metasploitable', Type দিন 'Linux' এবং Version দিন 'Ubuntu (64-bit)'।"
        data-en="Name it 'Metasploitable', set Type to 'Linux' and Version to 'Ubuntu (64-bit)'.">নাম
        দিন 'Metasploitable', Type দিন 'Linux' এবং Version দিন 'Ubuntu (64-bit)'।</li>
    <li data-bn="RAM দিন 1024 MB।" data-en="Set RAM to 1024 MB.">RAM দিন 1024 MB।</li>
    <li data-bn="'Use an existing virtual hard disk file' অপশনটি সিলেক্ট করে আপনার আনজিপ করা ফোল্ডার থেকে .vmdk ফাইলটি দেখিয়ে দিন।"
        data-en="Select 'Use an existing virtual hard disk file' and browse to the .vmdk file from your unzipped folder.">
        'Use an existing virtual hard disk file' অপশনটি সিলেক্ট করে আপনার আনজিপ করা ফোল্ডার থেকে
        .vmdk ফাইলটি দেখিয়ে দিন।</li>
</ol>

<h2 data-bn="ধাপ ৪: নেটওয়ার্ক কনফিগারেশন" data-en="Step 4: Network Configuration">ধাপ ৪: নেটওয়ার্ক
    কনফিগারেশন</h2>
<p data-bn="এটি সবচেয়ে গুরুত্বপূর্ণ ধাপ। আপনার অ্যাটাকার মেশিন (Kali) এবং টার্গেট মেশিন (Metasploitable) যেন একে অপরের সাথে যোগাযোগ করতে পারে কিন্তু ইন্টারনেট থেকে সুরক্ষিত থাকে, তার জন্য নেটওয়ার্ক সেটআপ করতে হবে।"
    data-en="This is the most important step. We need to set up the network so your attacker machine (Kali) and target machine (Metasploitable) can communicate with each other but stay isolated from the internet.">
    এটি সবচেয়ে গুরুত্বপূর্ণ ধাপ। আপনার অ্যাটাকার মেশিন (Kali) এবং টার্গেট মেশিন (Metasploitable) যেন
    একে অপরের সাথে যোগাযোগ করতে পারে কিন্তু ইন্টারনেট থেকে সুরক্ষিত থাকে, তার জন্য নেটওয়ার্ক সেটআপ করতে
    হবে।
</p>

<ol>
    <li data-bn="VirtualBox এ Kali Linux সিলেক্ট করে Settings -> Network এ যান।"
        data-en="Select Kali Linux in VirtualBox and go to Settings -> Network.">VirtualBox এ Kali
        Linux সিলেক্ট করে Settings -> Network এ যান।</li>
    <li data-bn="Adapter 1: 'NAT' (ইন্টারনেট পাওয়ার জন্য)।"
        data-en="Adapter 1: 'NAT' (to get internet).">Adapter 1: 'NAT' (ইন্টারনেট পাওয়ার জন্য)।</li>
    <li data-bn="Adapter 2: 'Host-only Adapter' সিলেক্ট করুন (টার্গেট মেশিনের সাথে কানেক্ট করার জন্য)।"
        data-en="Adapter 2: Select 'Host-only Adapter' (to connect with the target machine).">Adapter
        2: 'Host-only Adapter' সিলেক্ট করুন (টার্গেট মেশিনের সাথে কানেক্ট করার জন্য)।</li>
    <li data-bn="একইভাবে Metasploitable মেশিনের Settings -> Network এ যান।"
        data-en="Similarly, go to Settings -> Network for the Metasploitable machine.">একইভাবে
        Metasploitable মেশিনের Settings -> Network এ যান।</li>
    <li data-bn="এর Adapter 1 পরিবর্তন করে 'Host-only Adapter' করে দিন (যাতে এটি ইন্টারনেট থেকে বিচ্ছিন্ন থাকে কিন্তু Kali এর সাথে যুক্ত থাকে)।"
        data-en="Change its Adapter 1 to 'Host-only Adapter' (so it stays isolated from the internet but connected to Kali).">
        এর Adapter 1 পরিবর্তন করে 'Host-only Adapter' করে দিন (যাতে এটি ইন্টারনেট থেকে বিচ্ছিন্ন থাকে
        কিন্তু Kali এর সাথে যুক্ত থাকে)।</li>
</ol>

<div class="alert-box success">
    <i class="bi bi-check-circle"></i>
    <div>
        <strong data-bn="অভিনন্দন!" data-en="Congratulations!">অভিনন্দন!</strong>
        <span data-bn="আপনার নিজের ব্যক্তিগত পেনিট্রেশন টেস্টিং ল্যাব এখন সম্পূর্ণ প্রস্তুত। এখন আপনি দুটি মেশিনই চালু করে হ্যাকিং প্র্যাকটিস শুরু করতে পারেন।"
            data-en="Your own personal penetration testing lab is now completely ready. You can now start both machines and begin practicing hacking.">
            আপনার নিজের ব্যক্তিগত পেনিট্রেশন টেস্টিং ল্যাব এখন সম্পূর্ণ প্রস্তুত। এখন আপনি দুটি
            মেশিনই চালু করে হ্যাকিং প্র্যাকটিস শুরু করতে পারেন।
        </span>
    </div>
</div>

<h2 data-bn="পরবর্তী পদক্ষেপ" data-en="Next Steps">পরবর্তী পদক্ষেপ</h2>
<p data-bn="ল্যাব তৈরি হয়ে গেলে আপনার প্রথম কাজ হবে Kali Linux থেকে Nmap ব্যবহার করে Metasploitable মেশিনের IP অ্যাড্রেস খুঁজে বের করা এবং সেটিতে কী কী পোর্ট ওপেন আছে তা দেখা।"
    data-en="Once the lab is set up, your first task should be to use Nmap from Kali Linux to find the IP address of the Metasploitable machine and see what ports are open on it.">
    ল্যাব তৈরি হয়ে গেলে আপনার প্রথম কাজ হবে Kali Linux থেকে Nmap ব্যবহার করে Metasploitable মেশিনের
    IP অ্যাড্রেস খুঁজে বের করা এবং সেটিতে কী কী পোর্ট ওপেন আছে তা দেখা।
</p>

<div class="code-block">
    <pre><code># প্রথমে আপনার নেটওয়ার্ক রেঞ্জ জানুন
ip addr

# তারপর টার্গেট মেশিনের IP খুঁজুন
sudo netdiscover -r 192.168.56.0/24

# IP পেলে স্ক্যান করুন
nmap -sV -sC টার্গেট_আইপি</code></pre>
</div>
