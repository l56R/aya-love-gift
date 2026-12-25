ROMANTIC NEW YEAR GIFT FOR AYA
================================

PROJECT CONTENTS
- index.html: page structure
- style.css: dark romantic styling and responsive layout
- content.js: name, password, messages, photos, videos, timeline, music
- script.js: countdown, password screen, galleries and music controls
- assets/photos, assets/videos, assets/music: place your media here

1. FIRST THING: SET YOUR PASSWORD
Open content.js and change:
  giftPassword: "change-this-password",
to a password you choose. Do not use a password you use for other accounts.

IMPORTANT SECURITY NOTE:
This is a front-end password gate. The password is included in the public JavaScript file, so someone technical can inspect the source and bypass it. It is a cute extra step, NOT real security or private storage. For real access control, the media and page must be protected by server-side authentication.

2. ADD PHOTOS — NO FIXED COUNT
Copy your photos into assets/photos/
Then add entries to photos in content.js, for example:
  { src: "assets/photos/photo-01.jpg", caption: "Our favorite day · يومنا الحلو" },
Add as many entries as you need. Use jpg, png or webp.

3. ADD VIDEOS — NO FIXED COUNT
Copy videos into assets/videos/ (MP4 / H.264 is a good compatibility choice).
Add entries to videos in content.js:
  { src: "assets/videos/video-01.mp4", caption: "A memory · ذكرى" },
There is no code-imposed item limit. Hosting storage and bandwidth still apply. Many large videos can make the site slow or exceed free hosting limits; for lots of long videos, use a video host and embed them.

4. ADD MUSIC
Put an MP3 you are allowed to use in assets/music/ and set:
  music: "assets/music/our-song.mp3",
  songTitle: "Song name"
Phones usually block autoplay. Aya must tap the music button.

5. PERSONALIZE THE WORDS
Edit herName, intro, finalMessage, signature, messages and timeline in content.js.
Timeline item format:
  { date: "DD / MM / YYYY", title: "The beginning · البداية", text: "Your memory here · اكتب الذكرى هنا" },

6. COUNTDOWN
Default unlock: 2027-01-01 00:00 Egypt time (UTC+2):
  unlockAt: "2027-01-01T00:00:00+02:00"
Countdown uses the visitor's device clock. Changing the device clock can bypass the countdown. For server-enforced unlocking, use a backend.

7. TEST LOCALLY
Open index.html in a browser. To preview without waiting, temporarily change unlockAt in content.js to a date/time in the past, then restore the real date before publishing. Enter the password you configured.

8. PUBLISH WITH GITHUB PAGES
- Create an account at https://github.com/
- Create a new public repository.
- Upload index.html, style.css, content.js, script.js and the assets folder contents.
- Open Settings > Pages.
- Under Build and deployment choose Deploy from a branch.
- Choose main and /(root), then Save.
- Wait for the deployment and open the URL GitHub Pages shows.
- Test on your phone.

PRIVACY
A public GitHub Pages site is public to anyone who has the URL. Do not upload intimate/private images or anything you would not want shared. A front-end password is not a privacy boundary. Use server-side authentication and private media storage for genuinely private content.
