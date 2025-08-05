---
layout: base.njk
title: Get In Touch
---
Have a question or want to work together? Fill out the form below!

<!-- This form is ready for Netlify. The 'netlify' attribute makes it work automatically! -->
<form name="contact" method="POST" data-netlify="true" class="mt-6">
  <div class="grid grid-cols-1 gap-6">
    <label class="block">
      <span class="text-gray-700">Full name</span>
      <input type="text" name="name" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" placeholder="Jane Doe" required>
    </label>
    <label class="block">
      <span class="text-gray-700">Email address</span>
      <input type="email" name="email" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" placeholder="jane@example.com" required>
    </label>
    <label class="block">
      <span class="text-gray-700">Message</span>
      <textarea name="message" class="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50" rows="4" required></textarea>
    </label>
    <div class="block">
      <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg">
        Send Message
      </button>
    </div>
  </div>
</form>