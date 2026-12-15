# infomercial-nyc

The website for Infomercial, a TV rating and review app for iPhone.

Plain files and nothing to build: `index.html`, `site.css`, the phone, three
of the app's crayon marks, the posters, the icon, the App Store badge and the
app's own fonts. The site loads nothing from anywhere else, sends nothing
anywhere and keeps nothing about who visits it.

The front page is one screen that never scrolls: the small print at the top
(Release notes and Launch posters, then Support, Privacy and Terms), Apple's
badge, and On Air on an iPhone coming up from the foot of the page, with a
crayon star, a tomato and a reply around it. The name is said once, by the
app across its bars.

On an iPhone or iPad the front page opens the App Store by itself: Apple's
black badge comes over the white from the left, and after about a second
the App Store opens (`home.js`, the page's one script). It stays put for
somebody who came from another page of the site (those pages send their
address to the site alone, `same-origin`), for an address with `?stay` in
it, for Back, Forward and a reload, for a tab that has been sent once, and
for a page opened behind another tab. A touch anywhere but the badge in that
second stops it. Nothing is kept: the only mark is on the tab's own history.
On a computer, on Android, or with scripts off, the page is as it was.

`on-air.webp` is Apple's own iPhone 17 Pro bezel, from
Apple's design resources, with On Air on its screen, drawn in the Figma file
on the page Website · Landing. The marks in `marks/` are the app's
(`Design/Marks` in the app's repository).

`launch-posters/` is every launch poster on one wall, each taped up a little
off straight. Tapped, a poster offers a Download key, which saves it as a PNG
made in the browser from the picture on the page (`launch-posters/keep.js`).

What a link shows when it is shared is `preview.png`, the front page drawn to
the card's shape, for every page but the launch posters, which have their own
(`launch-posters/preview.png`) and the invitation, which has its own card.
The ?v= on each goes up whenever the picture changes.

The icon comes twice. `icon.svg` is the app's own, with its name across the
bars, and stands in the App Store tile. `favicon.svg` is the bars alone, for a
browser tab, where the name would only blur; `favicon.ico` is the same bars for
any page that names no icon, which a browser then asks for by that name.

`support/`, `terms/` and `privacy/` are the Support, Terms and Privacy pages,
at `infomercial.nyc/support`, `/terms` and `/privacy`, which is where the app
links to them. They began as copies of the pages in
[rabbitears-site](https://github.com/obishhh/rabbitears-site), which builds up
to 1.0.0 link to and which now only send a reader on to these, so these are
the ones to change. `support/terms.html` and `support/privacy.html` are where
Terms and Privacy were on this site before, and only send a reader on too.
They differ from those first pages in two things only: a chevron in the
margin left of each title, back to the front page, and the address to write
to, which here is desk@infomercial.nyc.

`release-notes/` is what has changed in the app, build by build, at
`infomercial.nyc/release-notes`, linked from the foot of the front page. It
shares `site.css` with the front page and the posters: the title in League
Gothic, each build's number the same, the day it went out beside it, and a
block of colour in the set's lettering naming each kind of change. Every
build is on it, newest first. The newest stands open and the rest fold to
their line. The next one goes over the newest before it ships, open, and
the one under it loses its open; its notes are the App Store's What's New.
Only what has been merged goes on it, a line each in plain words: nothing
still being worked on, and nothing about how it was built. Support, Terms and Privacy link to it in their small print.

There is no box for asking for something any more. Ideas go to
desk@infomercial.nyc, as Support says, and `feature-request/` sends a reader
on to Support. The website's own Supabase project and its table are still
there, under `Tools/site` in the app's repository, with nothing sending to
them.

© 2026 Owen Bishop. All rights reserved. The fonts in `fonts/` are not ours:
Hanken Grotesk, League Gothic and VT323 are under the SIL Open Font License,
and each licence is beside its font. They are the app's three faces: League
Gothic for headings, VT323 only on the set's own surfaces, and Hanken Grotesk
for everything people read. Nor are `app-store.svg` and
`app-store-black.svg`: the Download on the App Store badges are Apple's
(the white one at rest, the black under a pointer), and so is the iPhone in `on-air.webp`, both used as
Apple's marketing guidelines allow.
