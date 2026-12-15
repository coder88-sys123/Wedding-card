SAURAV & PAYEL — LUXURY ROYAL WEDDING WEBSITE
================================================

ফাইল:
- index.html : ওয়েবসাইটের কাঠামো ও লেখা
- style.css  : রং, ডিজাইন, মোবাইল responsive layout
- script.js  : মেনু, countdown, gallery lightbox ও RSVP demo

ANDROID-এ চালানোর নিয়ম (Acode):
1. Acode ইনস্টল/খুলুন।
2. Internal storage-এ SauravPayel নামে একটি folder তৈরি করুন।
3. এই ZIP-এর তিনটি ফাইল ওই folder-এ Extract করুন।
4. Acode থেকে index.html খুলুন।
5. Preview/Run বাটন চাপুন। না হলে ফাইল ম্যানেজার থেকে index.html Chrome-এ খুলুন।
6. ইন্টারনেট চালু রাখুন; Google Fonts এবং sample gallery images অনলাইন থেকে আসে।

নিজের তথ্য বসানো:
1. index.html-এ "Date to be announced" খুঁজে আসল তারিখ ও সময় লিখুন।
2. Venue name, address এবং Google Maps link পরিবর্তন করুন।
3. gallery-grid-এর sample image URL-গুলো নিজের ছবির URL দিয়ে বদলান।
   নিজের ছবি local folder-এ রাখলে, যেমন images/photo1.jpg, src="images/photo1.jpg" ব্যবহার করুন।
4. script.js-এর weddingDate পরিবর্তন করুন। JavaScript-এ মাস 0 থেকে শুরু:
   January=0, February=1, ... December=11.
5. RSVP WhatsApp চালু করতে script.js-এ whatsappNumber-এ country code-সহ নম্বর দিন,
   যেমন "919876543210"। নম্বরটি প্রকাশের আগে মালিকের অনুমতি নিন।

গুরুত্বপূর্ণ:
- Countdown-এ নমুনা তারিখ 25 December 2026, 6:00 PM দেওয়া আছে। অবশ্যই আসল তারিখ দিন।
- RSVP বর্তমানে demo; WhatsApp নম্বর ফাঁকা থাকলে শুধু demo confirmation দেখায়।
- এই project-এ database নেই। অতিথিদের RSVP অনলাইনে জমা রাখতে চাইলে পরে Formspree,
  Google Forms বা নিজস্ব backend যুক্ত করতে হবে।
- Sample wedding photos Unsplash থেকে আসে; প্রকাশের আগে নিজের অনুমোদিত ছবি ব্যবহার করুন।

Netlify-তে প্রকাশ:
1. Netlify-তে account খুলে লগইন করুন।
2. এই project folder-টি ZIP করুন।
3. Netlify-র Add new site / Deploy manually অংশে ZIP upload করুন।
4. deploy শেষ হলে পাওয়া netlify.app URL খুলে মোবাইলে পরীক্ষা করুন।
