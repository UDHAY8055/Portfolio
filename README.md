# Udhayveer Singh · Portfolio

My personal portfolio: automation, bots and web projects, plus experience, skills and contact.

- **Stack:** plain HTML, CSS and JavaScript with Three.js (bundled in `vendor/`). No build step, no `npm install`.
- **Hosting:** Vercel (every push to `main` deploys). `vercel.json` tells Vercel to serve the folder as a static site.

## Editing

Everything you see comes from [`content.js`](content.js): name, role, stats, skills, projects, experience and contact links.

- **Add a project:** add one entry to `PROJECTS`. Use `url` for where it lives now, or `subdomain` once it runs at `<subdomain>.<your domain>`.
- **3D avatar:** built in [`avatar.js`](avatar.js); change its colours in `AVATAR`. To use a picture instead, set `heroImage` to its path.
- **CV:** put it at `assets/resume.pdf` and set `resume: "assets/resume.pdf"` to show the Download CV button.

## The build animation

[`builder.js`](builder.js) runs on every load: cursor "agents" swarm the logo, draw blue wireframe boxes with size labels around each element, type the text in and resolve the content. Each section builds the first time it scrolls into view. The bottom pill shows progress and has Tour, speed (1×/2×/4×) and replay. Visitors with reduced motion turned on see the finished page straight away.

## Run locally

```bash
python3 -m http.server 8000
# or: npx serve .
```

Open http://localhost:8000. (Opening `index.html` directly does not work, because browsers block JS modules from `file://`.)

## Own domain and project subdomains

1. Buy the domain (for example `udhayveer.dev`) and add it to this project in Vercel → Settings → Domains.
2. Deploy each project as its own Vercel project and add `projectname.udhayveer.dev` as its domain. At your registrar, add a `CNAME` record for `projectname` pointing to `cname.vercel-dns.com`.
3. In `content.js`, set `domain` and change each project's `url` to `subdomain`.
