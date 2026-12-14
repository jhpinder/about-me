# jamespinder.com

Static personal site for [www.jamespinder.com](https://www.jamespinder.com), hosted free on GitHub Pages.
Plain HTML and CSS: no build step and no dependencies.

```
index.html              About (home page)
my-services/index.html  My Services
contact/index.html      Contact form (posts to Formspree)
404.html                Shown for any missing page
css/style.css           All styles
js/main.js              Footer year, contact-form guard
images/                 Photos
CNAME                   Custom domain for GitHub Pages
.nojekyll               Tells Pages to serve files as-is
```

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Contact form

GitHub Pages can't process form submissions, so the form posts to [Formspree](https://formspree.io) (free for 50 submissions/month):

1. Sign up at formspree.io and create a form. Set the email address messages should go to.
2. Copy the form's ID (the part after `/f/` in its endpoint, for example `xyzabcd`).
3. In `contact/index.html`, replace `YOUR_FORM_ID` with it, then commit and push.

Until you do, the Send button shows a "not set up yet" message instead of losing the visitor's message.

## Hosting on GitHub Pages

1. On GitHub, open the repo's **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*, then pick **main** and **/ (root)**. Save.
3. **Custom domain** should already show `www.jamespinder.com` (from the `CNAME` file). If not, enter it and save.
4. Change DNS (see below), wait for the DNS check to pass, then tick **Enforce HTTPS**.

## DNS (Squarespace Domains)

In Squarespace: **Domains → jamespinder.com → DNS → DNS Settings**.

1. Delete the **Squarespace Defaults** record group, which points the domain at the Squarespace site.
2. Add these records:

| Host | Type  | Data                 |
|------|-------|----------------------|
| www  | CNAME | `jhpinder.github.io` |
| @    | A     | `185.199.108.153`    |
| @    | A     | `185.199.109.153`    |
| @    | A     | `185.199.110.153`    |
| @    | A     | `185.199.111.153`    |

The four A records make `jamespinder.com` (without `www`) redirect to `www.jamespinder.com`.
Keep any other records, such as MX records for email.

Changes usually take effect within an hour. To check them:

```bash
dig +short www.jamespinder.com
```

The output should include `jhpinder.github.io`.

## After the switch

- The old Squarespace URLs `/my-services` and `/contact` keep working.
- The resume (`/s/JP-dev-resume-2026.pdf`) and `/digital-voice-speakers` pages are intentionally not included; those URLs show the 404 page.
- Once the new site is live, you can cancel the Squarespace **website** subscription. Keep the **domain** registration: it is billed separately, and cancelling it would lose jamespinder.com.
