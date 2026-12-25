<!-- Capsule Render waves with custom sprites. Edit the two text elements and gradient stops in assets/head.svg.
     Base: https://capsule-render.vercel.app/api?type=waving&height=238&color=0:06D6EE,50:7551EA,100:F14DBA&text=Harshad%20Agrawal&fontColor=F7F6FF&fontSize=58&fontAlignY=37&animation=fadeIn&desc=AI%20meets%20hardware%20meets%20security&descSize=22&descAlignY=57 -->
<p align="center">
  <img width="100%" src="./assets/head.svg" alt="Harshad Agrawal · AI meets hardware meets security">
  <!-- Typing SVG. Separate roles with semicolons and encode an ampersand as %26. Adjust color and pause here. -->
  <img width="100%" src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=29&duration=2600&pause=1300&color=39E6FF&center=true&vCenter=true&width=854&height=58&background=0D1024&lines=AI%2FML+Engineer;Cybersecurity+Enthusiast;Robotics+%26+Mechatronics+Builder;Data+Analyst" alt="AI/ML Engineer · Cybersecurity Enthusiast · Robotics &amp; Mechatronics Builder · Data Analyst">
</p>

<!-- The game and video run on GitHub Pages from docs/. The buttons work without scripts in the README. -->
<p align="center">
  <a href="https://harshad2321.github.io/Harshad2321/"><img src="./assets/play.svg" width="149" alt="Play Orbit Run"></a>&nbsp;
  <a href="https://harshad2321.github.io/Harshad2321/#demo"><img src="./assets/watch.svg" width="133" alt="Watch the 21-second demo"></a>
</p>

## About me

I'm **[Harshad](https://myself-gules-psi.vercel.app/)**. I like figuring out how a machine goes from *“I saw something”* to *“I know what to do next.”* That question keeps pulling me from data and machine learning into robotics, electronics and security.

I enjoy debugging even more than coding. It's a puzzle, and my favorite clue is the smallest input that breaks something.

<details>
<summary><strong>What's on my workbench?</strong></summary>

- **Learning** C, advanced Python for AI/ML, React and APIs.
- **Building supporting tools** with HTML, CSS, JavaScript, Node.js and MongoDB when a project needs a dashboard.
- **Looking for teammates** for open-source ML, robotics and mechatronics builds, cybersecurity research and hackathons. [Send me your idea](mailto:harshad.agrawal2005@gmail.com).

</details>

<details>
<summary><strong>🎮 Secret level</strong> · Fly through the pixel art</summary>

<!-- Local animation with a still frame for reduced motion. Click the scene to play. -->
<a href="https://harshad2321.github.io/Harshad2321/">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./docs/still.png">
    <img width="100%" src="./docs/orbit.gif" alt="A pixel rocket flies across a sunset lake beneath a ringed planet. Play Orbit Run.">
  </picture>
</a>

Collect ten stars to change the sky. Dodge the rocks. The trick behind the planet is to draw half the ring, draw the planet, then finish the ring in front.

[Play Orbit Run](https://harshad2321.github.io/Harshad2321/) · [See how the scene is drawn](./docs/scene.js) · [Watch the flight](https://harshad2321.github.io/Harshad2321/#demo)

</details>

---

## <img src="./assets/merge.svg" width="22" alt=""> Open source · The two-pixel puzzle

**[Img2Num #870](https://github.com/Ryan-Millard/Img2Num/pull/870) · Merged** &nbsp; `C++` `Catch2` `Image processing`

All 17 existing tests passed. With bounds checks on, a two-pixel image crashed the CPU filter in RGB mode. The same image worked in CIELAB. **Where would you look first?**

<details>
<summary><strong>Reveal the bug and the fix</strong></summary>

The filter filled a color buffer only in CIELAB mode. But the loop that visited neighboring pixels read that buffer *before* checking the mode. In RGB, the buffer was empty.

I moved those reads inside the CIELAB branch. Then I called the CPU path directly in a regression test so a GPU couldn't bypass the code under test.

With bounds checks on, the old code failed on the first RGB run. After the fix, all 22 assertions passed. The test checks both modes, including that neighboring colors move closer together while each pixel keeps its own transparency.

[Original issue](https://github.com/Ryan-Millard/Img2Num/issues/400) · [Three-file diff](https://github.com/Ryan-Millard/Img2Num/pull/870/files) · [Merged commit](https://github.com/Ryan-Millard/Img2Num/commit/26859ff9b65668a5686c77d232218e32e68106d2)

</details>

---

## Five pillars

| Focus | Questions I like to work on |
| :--- | :--- |
| 🤖 **AI/ML** | Can a model tell a planet candidate from a false positive? |
| 🛡️ **Cybersecurity** | What should a system do when it can't trust an input? |
| 📊 **Data analysis** | Did a change help everyone, or did the average hide something? |
| 🦾 **Robotics** | How should a robot react when two sensors disagree? |
| ⚙️ **Mechatronics** | How do mechanics, electronics and code turn a command into precise motion? |

## <img src="./assets/star.svg" width="22" alt=""> Featured projects

| Project | What it does |
| :--- | :--- |
| [Exoplanet Classifier](https://github.com/Harshad2321/Exoplanet-Classifier-NASA-KOI-K2-TESS-)<br><sub>AI/ML</sub> | Classifies NASA planet candidates with Random Forest and Extra Trees. |
| [NanoGPT](https://github.com/Harshad2321/NanoGPT)<br><sub>AI/ML</sub> | Generates Shakespeare one character at a time with a tiny PyTorch transformer. |
| [ExperimentIQ](https://github.com/Harshad2321/ExperimentIQ)<br><sub>Data analysis</sub> | Checks A/B test reliability and estimates the effect on each customer group. |
<!-- To add a project, copy a row above this comment and replace the placeholders.
| [REPO_NAME](https://github.com/Harshad2321/REPO_NAME)<br><sub>AI/ML</sub> | [REPO_DESCRIPTION] · [TECH_USED] |
| [REPO_NAME](https://github.com/Harshad2321/REPO_NAME)<br><sub>Cybersecurity</sub> | [REPO_DESCRIPTION] · [TECH_USED] |
| [REPO_NAME](https://github.com/Harshad2321/REPO_NAME)<br><sub>Data analysis</sub> | [REPO_DESCRIPTION] · [TECH_USED] |
| [REPO_NAME](https://github.com/Harshad2321/REPO_NAME)<br><sub>Robotics / Mechatronics</sub> | [REPO_DESCRIPTION] · [TECH_USED] |
-->

---

## Tech stack

<!-- Local animated strips using skillicons.dev and Devicon. Change the accent color or lift duration inside each SVG.
     Icon sources and licenses are in assets/NOTICE.md. Update alt text if you change an icon. -->
<p align="center">
  <img src="./assets/languages.svg" width="365" alt="Languages · C, Python, JavaScript, R">
  <img src="./assets/ml.svg" width="365" alt="Machine learning · PyTorch, scikit-learn, TensorFlow">
  <img src="./assets/data.svg" width="365" alt="Data · NumPy, pandas, MySQL, MongoDB">
  <img src="./assets/cloud.svg" width="365" alt="Cloud and deployment · AWS, Azure, Google Cloud, Vercel">
  <img src="./assets/web.svg" width="365" alt="Supporting web tools · HTML5, CSS3, Node.js">
</p>

<!-- Hardware / embedded. Add verified tools here when ready.
**Hardware** · [BOARD_OR_CONTROLLER] · [SENSORS] · [ACTUATORS]
-->

---

## GitHub activity

[Contribution history](https://github.com/Harshad2321?tab=overview) · [My merged pull requests](https://github.com/pulls?q=is%3Apr+author%3AHarshad2321+is%3Amerged) · [Img2Num in my activity](https://github.com/Harshad2321?tab=overview&from=2026-12-01&to=2026-12-31)

<!-- Live cards. Match bg_color and background. Set title_color, ring and fire for the accents. -->
<p align="center">
  <img width="365" src="https://github-readme-stats.vercel.app/api?username=Harshad2321&show_icons=true&hide_border=true&bg_color=0D1024&title_color=42E8FF&text_color=E3E4FF&icon_color=FE60C0&ring_color=A879FF&hide_rank=true&card_width=495&custom_title=GitHub%20activity" alt="Harshad's GitHub activity">
  <img width="365" src="https://streak-stats.demolab.com/?user=Harshad2321&hide_border=true&background=0D1024&ring=AF84FF&fire=FF63BA&currStreakLabel=42E8FF&sideLabels=42E8FF&dates=B7B8D9&currStreakNum=FFFFFF&sideNums=FFFFFF" alt="Current and longest GitHub contribution streaks">
  <img width="420" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Harshad2321&layout=compact&hide_border=true&bg_color=0D1024&title_color=42E8FF&text_color=E3E4FF&card_width=500&langs_count=6" alt="Language breakdown by code volume across public repositories">
</p>

<!-- Trophy renderer compatible with github-profile-trophy. Change theme, column and row to adjust the display. -->
<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="https://github-trophies.vercel.app/?username=Harshad2321&theme=tokyonight&column=3&row=2&margin-w=8&margin-h=8&no-frame=true">
    <img width="700" src="https://github-trophies.vercel.app/?username=Harshad2321&theme=tokyonight&column=6&row=1&margin-w=8&margin-h=8&no-frame=true" alt="GitHub profile trophies for Harshad2321">
  </picture>
</p>

<!-- The existing snake workflow publishes this file to the output branch. Edit its palette in .github/workflows/snake.yml. -->
<img src="https://raw.githubusercontent.com/Harshad2321/Harshad2321/output/snake.svg" width="100%" alt="A pixel snake eats the squares on my contribution graph">

---

## Let's build something

Got a hackathon team, a robotics build or an open-source research idea? I'd love to hear what you're trying to figure out.

<!-- Shields.io badges. The last hex value in the path sets the background. Change logoColor for each accent.
     LinkedIn uses a local Shields badge with an added monogram. Replace the Discord link with /users/NUMERIC_ID when available. -->
<p align="center">
  <a href="https://myself-gules-psi.vercel.app/"><img src="https://img.shields.io/badge/Portfolio-11152D?style=for-the-badge&logo=vercel&logoColor=28D8EF" alt="Portfolio"></a>
  <a href="https://www.linkedin.com/in/harshad-agrawal-486964322/"><img src="./assets/linkedin.svg" alt="LinkedIn"></a>
  <a href="mailto:harshad.agrawal2005@gmail.com"><img src="https://img.shields.io/badge/Gmail-11152D?style=for-the-badge&logo=gmail&logoColor=FD79B5" alt="Gmail"></a>
  <a href="https://discord.com/channels/@me"><img src="https://img.shields.io/badge/tedx__2321-11152D?style=for-the-badge&logo=discord&logoColor=28D8EF" alt="Discord · tedx_2321"></a>
  <br>
  <a href="https://leetcode.com/u/harshadagrawal/"><img src="https://img.shields.io/badge/LeetCode-11152D?style=for-the-badge&logo=leetcode&logoColor=28D8EF" alt="LeetCode"></a>
  <a href="https://www.hackerrank.com/profile/harshad_agrawal1"><img src="https://img.shields.io/badge/HackerRank-11152D?style=for-the-badge&logo=hackerrank&logoColor=AD90FF" alt="HackerRank"></a>
  <a href="https://instagram.com/harshad_agrawal_2005"><img src="https://img.shields.io/badge/Instagram-11152D?style=for-the-badge&logo=instagram&logoColor=FD79B5" alt="Instagram"></a>
</p>

<!-- Capsule Render footer. Edit the text and gradient in assets/foot.svg.
     Base: https://capsule-render.vercel.app/api?type=waving&section=footer&height=152&color=0:06D6EE,50:7551EA,100:F14DBA&text=Build%20intelligent%20machines.%20Make%20them%20secure.&fontColor=FFFFFF&fontSize=26&fontAlignY=73&animation=fadeIn -->
<img width="100%" src="./assets/foot.svg" alt="Build intelligent machines. Make them secure.">
