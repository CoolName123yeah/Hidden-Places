Hidden Places - website

HOW TO OPEN IT
Some browsers block videos and fonts when you double-click index.html, so the safest way is a tiny local server:
  1. Open a terminal in this folder.
  2. Run:  python3 -m http.server 8000
     (or with Node:  npx serve .)
  3. Visit  http://localhost:8000
To put it online, upload the whole folder (index.html + assets) to GitHub Pages, Netlify, Vercel or any web host.

WHAT'S INSIDE
  index.html          the whole site (HTML, CSS and JavaScript in one file)
  assets/fonts/       Coming Soon and Patrick Hand
  assets/img/         photos, sun, moon, trees, grass, cat, paper texture
  assets/svg/light/   cloud shapes, icons and buttons for day mode (exported from Figma)
  assets/svg/dark/    the same in night-mode colours
  assets/video/       the compressed videos and their still frames

EDITING CONTENT
Near the top of the <script> in index.html, look for "CONTENT - edit these":
  ABOUT_TEXT   the About page text
  RESOURCES    the links on the Resources page
  PLACES       each location: name, media (photos/videos), camping note, campsites, sample weather
Add a photo:  put it in assets/img and add its path to that place's "media" list.
Add a video:  {video:'assets/video/name.mp4', poster:'assets/video/name.jpg'}
Campsites:    name, text, photos:[...], link

Pages are reached with links like index.html#about, #resources, #trehoje, #kalo, #poskaer.
The weather numbers are sample data, not a live forecast.
