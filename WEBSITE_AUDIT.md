# Website audit: qubtic.tech against nttechinnovation.com

Date: 30 December 2026. Scope: the home page of both sites.

## What the reference does well

- A 3D mascot and a robot hand in the hero, plus a background video.
- A floating "AI assistant" bubble that invites a conversation.
- A looping video for each service area.
- A five step process section with motion.
- Tool logos, client logos and project cards with strong imagery.

## Gaps found on qubtic.tech, and their status

| Gap | Status |
| --- | --- |
| Hero used a generic cube GIF, with no character of its own | Fixed: Qubi, an original 3D robot that follows the pointer and waves |
| No way to guide a visitor from any page | Fixed: Qubi guide bubble with scripted answers and links (no AI backend) |
| Flat hero background | Fixed: drifting point network that reacts to the pointer |
| All four services shared one photo, which was also the featured project image | Fixed: one animated illustration per service |
| Nothing explains how a project runs | Fixed: "Watch an idea ship" walkthrough with play and pause |
| No tool or technology strip on the home page | Fixed: scrolling tool strip |

## Still open (needs your content or a decision)

- **Client logos and testimonials.** The home page shows neither. `ClientLogoCloud.tsx`
  lists partnerships such as "Y Combinator Alumni" and "AWS Cloud Network". Do not
  publish it unless each one is true.
- **Claims.** "50+ products shipped" and "4.9/5 partner satisfaction" should be checked.
- **Quote under the hero.** "People build websites ... selling stuff" reads like filler.
- **Service links.** UI/UX Design opens the web development page, Brand Design opens
  SaaS development, and Graphic Design opens Framer development.
- **Canonical address.** The site is served at `www.qubtic.tech` while the metadata
  names `qubtic.tech`. Check that one redirects to the other.
- **Hero photo.** A real photo of your team or product would be stronger.
- **Video.** The motion here is drawn in code. Filmed or rendered clips would need
  to be produced separately.
- **Next.js security advisories.** `npm audit` reports moderate advisories for Next.js
  16.0.0 to 16.4.4; this project is on 16.4.3. Upgrading is worth doing as its own change.

## Where the new code lives

`src/components/experience/`. To remove the robot from the hero, delete `<QubiRobot />`
in `HeroSection.tsx`. To edit the guide's answers, change `topics` in `QubiAssistant.tsx`.
The only new runtime dependency is `three`, loaded after the page has painted.
