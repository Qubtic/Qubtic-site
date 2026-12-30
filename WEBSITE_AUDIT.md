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
| Hero animation (cube GIF) | Kept the cube at your request; the background behind it now moves with the mouse |
| No way to guide a visitor from any page | Fixed: Qubi guide bubble with scripted answers and links (no AI backend) |
| Flat hero background | Fixed: light, point network and small cubes that follow the mouse |
| All four services shared one photo, which was also the featured project image | Fixed: one animated illustration per home page service |
| Nothing explains how a project runs | Fixed: "Watch an idea ship" walkthrough with play and pause |
| No tool or technology strip on the home page | Fixed: scrolling tool strip |

## Still open (needs your content or a decision)

- **Client logos and testimonials.** The home page shows neither. `ClientLogoCloud.tsx`
  lists partnerships such as "Y Combinator Alumni" and "AWS Cloud Network". Do not
  publish it unless each one is true.
- **Claims.** "50+ products shipped" and "4.9/5 partner satisfaction" should be checked.
- **Quote under the hero.** "People build websites ... selling stuff" reads like filler.
- **New services.** They live in `src/data/addedServices.ts` and are added to the database list.
  Deleting one in the admin panel will not remove it; delete it from that file.
  Check the wording, especially SEO and marketing.
- **Canonical address.** The site is served at `www.qubtic.tech` while the metadata
  names `qubtic.tech`. Check that one redirects to the other.
- **Hero photo.** A real photo of your team or product would be stronger.
- **Video.** The motion here is drawn in code. Filmed or rendered clips would need
  to be produced separately.
- **Next.js security advisories.** `npm audit` reports moderate advisories for Next.js
  16.0.0 to 16.4.4; this project is on 16.4.3. Upgrading is worth doing as its own change.

## Where the new code lives

`src/components/experience/`. The hero background is `HeroBackdrop.tsx`, and the guide answers are `topics` in
`QubiAssistant.tsx`. No new runtime dependencies were added.
