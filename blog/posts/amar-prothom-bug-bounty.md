---
title: "আমার প্রথম বাগ বাউন্টি অভিজ্ঞতা"
description: "কিভাবে আমি একটি জনপ্রিয় ওয়েবসাইটে XSS দুর্বলতা খুঁজে পেয়েছি এবং আমার প্রথম বাগ বাউন্টি পুরস্কার জিতেছি।"
keywords: "Bug Bounty, XSS, Cross-Site Scripting, Web Security, বাগ বাউন্টি, সাইবার নিরাপত্তা"
date: "৮ ফেব্রুয়ারি, ২০২৬"
read_time: "৮ মিনিট"
category_slug: "bugbounty"
category_name: "বাগ বাউন্টি"
lang: "bn"
---

<h2 data-bn="শুরুর কথা" data-en="Introduction">শুরুর কথা</h2>
<p data-bn="বাগ বাউন্টি হান্টিং শুরু করার পর থেকে আমি অনেক ওয়েবসাইট টেস্ট করেছিলাম, কিন্তু কোনো গুরুত্বপূর্ণ দুর্বলতা খুঁজে পাইনি। তিন মাস পরিশ্রমের পর অবশেষে আমি একটি জনপ্রিয় e-commerce ওয়েবসাইটে একটি Stored XSS দুর্বলতা আবিষ্কার করি।"
    data-en="After starting bug bounty hunting, I tested many websites but couldn't find any significant vulnerabilities. After three months of hard work, I finally discovered a Stored XSS vulnerability in a popular e-commerce website.">
    বাগ বাউন্টি হান্টিং শুরু করার পর থেকে আমি অনেক ওয়েবসাইট টেস্ট করেছিলাম, কিন্তু কোনো গুরুত্বপূর্ণ
    দুর্বলতা খুঁজে পাইনি। তিন মাস পরিশ্রমের পর অবশেষে আমি একটি জনপ্রিয় e-commerce ওয়েবসাইটে একটি
    Stored XSS দুর্বলতা আবিষ্কার করি।
</p>

<h2 data-bn="লক্ষ্য নির্বাচন" data-en="Target Selection">লক্ষ্য নির্বাচন</h2>
<p data-bn="আমি HackerOne এ একটি মাঝারি আকারের প্রোগ্রাম বেছে নিয়েছিলাম। বড় প্রোগ্রামগুলোতে অনেক প্রতিযোগিতা থাকে, তাই শুরুতে ছোট প্রোগ্রাম বেছে নেওয়া ভালো। আমার টার্গেটে ছিল:"
    data-en="I chose a medium-sized program on HackerOne. Big programs have a lot of competition, so it's better to choose smaller ones at the start. My targets included:">
    আমি HackerOne এ একটি মাঝারি আকারের প্রোগ্রাম বেছে নিয়েছিলাম। বড় প্রোগ্রামগুলোতে অনেক প্রতিযোগিতা
    থাকে, তাই শুরুতে ছোট প্রোগ্রাম বেছে নেওয়া ভালো। আমার টার্গেটে ছিল:
</p>
<ul>
    <li data-bn="একটি e-commerce ওয়েবসাইট যেখানে ব্যবহারকারীরা পণ্য কিনতে পারে"
        data-en="An e-commerce website where users could buy products">একটি e-commerce ওয়েবসাইট যেখানে
        ব্যবহারকারীরা পণ্য কিনতে পারে</li>
    <li data-bn="ব্যবহারকারী প্রোফাইল সিস্টেম" data-en="User profile system">ব্যবহারকারী প্রোফাইল
        সিস্টেম</li>
    <li data-bn="রিভিউ এবং কমেন্ট ফিচার" data-en="Review and comment features">রিভিউ এবং কমেন্ট ফিচার
    </li>
</ul>

<h2 data-bn="রিকনেসান্স (Reconnaissance)" data-en="Reconnaissance">রিকনেসান্স (Reconnaissance)</h2>
<p data-bn="প্রথমে আমি সম্পূর্ণ ওয়েবসাইট ঘুরে দেখি এবং সব ফিচার টেস্ট করি। আমি খেয়াল করলাম যে পণ্যের রিভিউ সেকশনে ব্যবহারকারীরা তাদের মতামত লিখতে পারছে।"
    data-en="First, I explored the entire website and tested all features. I noticed that users could write their opinions in the product review section.">
    প্রথমে আমি সম্পূর্ণ ওয়েবসাইট ঘুরে দেখি এবং সব ফিচার টেস্ট করি। আমি খেয়াল করলাম যে পণ্যের রিভিউ
    সেকশনে ব্যবহারকারীরা তাদের মতামত লিখতে পারছে।
</p>

<div class="alert-box info">
    <i class="bi bi-info-circle"></i>
    <div>
        <strong data-bn="টিপস:" data-en="Pro Tip:">টিপস:</strong>
        <span
            data-bn="সবসময় সেই জায়গাগুলো টেস্ট করুন যেখানে ব্যবহারকারীরা ইনপুট দিতে পারে - ফর্ম, কমেন্ট, সার্চ বক্স ইত্যাদি।"
            data-en="Always test places where users can input data - forms, comments, search boxes, etc.">
            সবসময় সেই জায়গাগুলো টেস্ট করুন যেখানে ব্যবহারকারীরা ইনপুট দিতে পারে - ফর্ম, কমেন্ট, সার্চ
            বক্স ইত্যাদি।
        </span>
    </div>
</div>

<h2 data-bn="দুর্বলতা আবিষ্কার" data-en="Vulnerability Discovery">দুর্বলতা আবিষ্কার</h2>
<p data-bn="আমি রিভিউ ফিল্ডে একটি সাধারণ XSS পেলোড ইনজেক্ট করার চেষ্টা করি:"
    data-en="I tried injecting a simple XSS payload into the review field:">
    আমি রিভিউ ফিল্ডে একটি সাধারণ XSS পেলোড ইনজেক্ট করার চেষ্টা করি:
</p>

<div class="code-block">
    <pre><code>&lt;script&gt;alert('XSS')&lt;/script&gt;</code></pre>
</div>

<p data-bn="কিন্তু এটা কাজ করেনি। ওয়েবসাইট &lt;script&gt; ট্যাগ ব্লক করছিল। তখন আমি একটি ভিন্ন পদ্ধতি চেষ্টা করি - HTML ইভেন্ট হ্যান্ডলার ব্যবহার করে:"
    data-en="But it didn't work. The website was blocking &lt;script&gt; tags. Then I tried a different approach - using HTML event handlers:">
    কিন্তু এটা কাজ করেনি। ওয়েবসাইট &lt;script&gt; ট্যাগ ব্লক করছিল। তখন আমি একটি ভিন্ন পদ্ধতি চেষ্টা
    করি - HTML ইভেন্ট হ্যান্ডলার ব্যবহার করে:
</p>

<div class="code-block">
    <pre><code>&lt;img src=x onerror="alert('XSS')"&gt;</code></pre>
</div>

<p data-bn="এবং সফল! একটি alert বক্স পপআপ হলো। এর মানে হচ্ছে ওয়েবসাইট ব্যবহারকারীর ইনপুট সঠিকভাবে স্যানিটাইজ করছিল না।"
    data-en="And success! An alert box popped up. This meant the website wasn't properly sanitizing user input.">
    এবং সফল! একটি alert বক্স পপআপ হলো। এর মানে হচ্ছে ওয়েবসাইট ব্যবহারকারীর ইনপুট সঠিকভাবে স্যানিটাইজ
    করছিল না।
</p>

<h2 data-bn="প্রভাব যাচাই (Impact Verification)" data-en="Impact Verification">প্রভাব যাচাই (Impact
    Verification)</h2>
<p data-bn="শুধু XSS খুঁজে পাওয়াই যথেষ্ট নয়। আপনাকে এর প্রভাব দেখাতে হবে। আমি দেখালাম যে এই দুর্বলতা দিয়ে:"
    data-en="Just finding XSS isn't enough. You need to demonstrate its impact. I showed that this vulnerability could:">
    শুধু XSS খুঁজে পাওয়াই যথেষ্ট নয়। আপনাকে এর প্রভাব দেখাতে হবে। আমি দেখালাম যে এই দুর্বলতা দিয়ে:
</p>
<ol>
    <li data-bn="ব্যবহারকারীর কুকি চুরি করা সম্ভব" data-en="User cookies could be stolen">ব্যবহারকারীর
        কুকি চুরি করা সম্ভব</li>
    <li data-bn="সেশন হাইজ্যাক করা যায়" data-en="Sessions could be hijacked">সেশন হাইজ্যাক করা যায়
    </li>
    <li data-bn="Phishing পেজ তৈরি করা সম্ভব" data-en="Phishing pages could be created">Phishing পেজ
        তৈরি করা সম্ভব</li>
</ol>

<div class="alert-box warning">
    <i class="bi bi-exclamation-triangle"></i>
    <div>
        <strong data-bn="সতর্কতা:" data-en="Warning:">সতর্কতা:</strong>
        <span data-bn="শুধুমাত্র নিজের একাউন্টে টেস্ট করুন। অন্য ব্যবহারকারীদের ক্ষতি করবেন না।"
            data-en="Only test on your own account. Don't harm other users.">
            শুধুমাত্র নিজের একাউন্টে টেস্ট করুন। অন্য ব্যবহারকারীদের ক্ষতি করবেন না।
        </span>
    </div>
</div>

<h2 data-bn="রিপোর্ট জমা দেওয়া" data-en="Submitting the Report">রিপোর্ট জমা দেওয়া</h2>
<p data-bn="আমি একটি বিস্তারিত রিপোর্ট লিখেছিলাম যাতে ছিল:"
    data-en="I wrote a detailed report that included:">
    আমি একটি বিস্তারিত রিপোর্ট লিখেছিলাম যাতে ছিল:
</p>
<ul>
    <li data-bn="দুর্বলতার বিস্তারিত বর্ণনা" data-en="Detailed description of the vulnerability">
        দুর্বলতার বিস্তারিত বর্ণনা</li>
    <li data-bn="ধাপে ধাপে পুনরুৎপাদন করার নির্দেশনা" data-en="Step-by-step reproduction instructions">
        ধাপে ধাপে পুনরুৎপাদন করার নির্দেশনা</li>
    <li data-bn="প্রভাব এবং ঝুঁকির মাত্রা" data-en="Impact and risk severity">প্রভাব এবং ঝুঁকির মাত্রা
    </li>
    <li data-bn="সমাধানের পরামর্শ" data-en="Remediation recommendations">সমাধানের পরামর্শ</li>
    <li data-bn="স্ক্রিনশট এবং POC ভিডিও" data-en="Screenshots and POC video">স্ক্রিনশট এবং POC ভিডিও
    </li>
</ul>

<h2 data-bn="ফলাফল" data-en="Result">ফলাফল</h2>
<p data-bn="২৪ ঘন্টার মধ্যে টিম আমার রিপোর্ট ভেরিফাই করে এবং দুর্বলতাটি 'High Severity' হিসেবে চিহ্নিত করে। ৭ দিন পর তারা ফিক্স ডিপ্লয় করে এবং আমি $500 পুরস্কার পাই!"
    data-en="Within 24 hours, the team verified my report and marked the vulnerability as 'High Severity'. After 7 days, they deployed the fix and I received a $500 reward!">
    ২৪ ঘন্টার মধ্যে টিম আমার রিপোর্ট ভেরিফাই করে এবং দুর্বলতাটি 'High Severity' হিসেবে চিহ্নিত করে। ৭
    দিন পর তারা ফিক্স ডিপ্লয় করে এবং আমি $500 পুরস্কার পাই!
</p>

<div class="alert-box success">
    <i class="bi bi-check-circle"></i>
    <div>
        <strong data-bn="সফলতা!" data-en="Success!">সফলতা!</strong>
        <span data-bn="ধৈর্য এবং অধ্যবসায় থাকলে অবশ্যই সফলতা আসবে।"
            data-en="With patience and perseverance, success will definitely come.">
            ধৈর্য এবং অধ্যবসায় থাকলে অবশ্যই সফলতা আসবে।
        </span>
    </div>
</div>

<h2 data-bn="শিক্ষা" data-en="Lessons Learned">শিক্ষা</h2>
<ol>
    <li data-bn="হাল ছাড়বেন না - প্রথম তিন মাস কিছু পাইনি কিন্তু চেষ্টা চালিয়ে গেছি"
        data-en="Don't give up - I found nothing for the first three months but kept trying">হাল ছাড়বেন
        না - প্রথম তিন মাস কিছু পাইনি কিন্তু চেষ্টা চালিয়ে গেছি</li>
    <li data-bn="বিভিন্ন পেলোড চেষ্টা করুন - একটা কাজ না করলে অন্যটা করে দেখুন"
        data-en="Try different payloads - if one doesn't work, try another">বিভিন্ন পেলোড চেষ্টা করুন -
        একটা কাজ না করলে অন্যটা করে দেখুন</li>
    <li data-bn="প্রভাব দেখান - শুধু বাগ খুঁজলেই হবে না, এর ক্ষতি দেখাতে হবে"
        data-en="Show impact - don't just find bugs, demonstrate their harm">প্রভাব দেখান - শুধু বাগ
        খুঁজলেই হবে না, এর ক্ষতি দেখাতে হবে</li>
    <li data-bn="বিস্তারিত রিপোর্ট লিখুন - ভালো রিপোর্ট দ্রুত গ্রহণযোগ্যতা পায়"
        data-en="Write detailed reports - good reports get accepted faster">বিস্তারিত রিপোর্ট লিখুন -
        ভালো রিপোর্ট দ্রুত গ্রহণযোগ্যতা পায়</li>
</ol>

<h2 data-bn="উপসংহার" data-en="Conclusion">উপসংহার</h2>
<p data-bn="বাগ বাউন্টি হান্টিং একটি দীর্ঘমেয়াদী খেলা। প্রথম দিকে সফলতা না পেলেও হতাশ হবেন না। শিখতে থাকুন, চেষ্টা করতে থাকুন, এবং সবচেয়ে গুরুত্বপূর্ণ - নৈতিকতার সাথে হ্যাকিং করুন।"
    data-en="Bug bounty hunting is a long-term game. Don't get discouraged if you don't find success initially. Keep learning, keep trying, and most importantly - hack ethically.">
    বাগ বাউন্টি হান্টিং একটি দীর্ঘমেয়াদী খেলা। প্রথম দিকে সফলতা না পেলেও হতাশ হবেন না। শিখতে থাকুন,
    চেষ্টা করতে থাকুন, এবং সবচেয়ে গুরুত্বপূর্ণ - নৈতিকতার সাথে হ্যাকিং করুন।
</p>
