# Study Buddy landing page

The marketing site for Study Buddy, live at https://smith713.github.io/study-buddy-landing/.
Built with React and Vite. Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`).

## Run it locally

```
npm install
npm run dev      # local preview with live reload
npm run build    # production build in dist/
```

## Where things live

| What | Where |
| --- | --- |
| App Store link | `src/config.js` (`APP_STORE_URL`) |
| Page sections | `src/components/` (one file per section) |
| Course, feature, how-it-works and quiz text | `src/data/` |
| Mascot (drawn in code, three moods) | `src/components/Buddy.jsx` |
| Styles | `src/styles/` (`base.css` holds colors, fonts and spacing) |
| Fonts | Gabarito and Atkinson Hyperlegible Next, self-hosted through `@fontsource-variable` |
| Images | `public/images/` |
| Support and privacy pages | `public/support.html`, `public/privacy.html` |
| Email signup | `public/signup.html` (MailerLite form, shown in an iframe) |
| Search and sharing details | `index.html` |

## App Store badge

`public/images/app-store-badge.png` is Apple's official black "Download on the App Store" badge.
Apple's rules: don't change its colors, proportions or wording, don't animate it, and keep clear
space around it. To use Apple's vector version, download it from
https://tools.applemarketingtools.com and swap the file.

`index.html` also includes `apple-itunes-app`, which shows a banner in Safari on iPhone and iPad
that opens Study Buddy in the App Store.

## Email signup (MailerLite)

The form in `public/signup.html` is MailerLite's embed code (account `2763064`). The custom block at
the end of that file restyles it to match the site and reports its height to the landing page, so
the iframe never scrolls. Test a signup after changing the form, and check that the subscriber
shows up in MailerLite.
