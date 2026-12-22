# intro.data8014.com

The public page of HKU DATA8014, *Principles of Deep Representation Learning*
(Fall 2026): the course, its schedule, readings, assessment and teaching team,
and CourseDock, the platform it ran on. Course work itself happens at
[data8014.com](https://data8014.com/).

It is one static page with no build step. Its layout follows the Nestor project
page: a centred text column, a sticky table of contents on wide screens, and
the video slightly wider than the text. The colours are the `:root` tokens in
`styles.css`.

| File | What |
| --- | --- |
| `index.html` | All of the content |
| `styles.css` | Layout and tokens |
| `toc.js` | Highlights the contents entry of the section on screen |
| `assets/` | Icons, the share image, the CourseDock video and its poster, sponsor logos |
| `CNAME` | The custom domain for GitHub Pages |

## Preview

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Where the content comes from

- The course facts, schedule, assessment and teaching team come from the Course
  info tabs on data8014.com. Homework release and due dates come from the
  platform's assignments. Change them in both places.
- `assets/coursedock.mp4` is the CourseDock intro video, the same file as
  `docs/assets/intro.mp4` in the CourseDock repository. Its students and chats
  are made up. `coursedock-poster.jpg` is its first frame.
- `logo.svg` is the course's mark, copied from the data8014.com app
  (`apps/web/public/favicon.svg` in data8014-v2): a manifold with three points
  on it and two off it. The colours and the "DATA 8014" wordmark follow that
  app too: indigo `#3d47c4`, magenta `#c2417e`. `favicon-32.png`,
  `apple-touch-icon.png` and `og.png` (the link preview) were rendered from the
  mark with headless Chrome; re-make them if the mark or the title changes.

Keep exam questions, homework solutions and anything from student records off
this page. The one exception, kept by the maintainer's decision, is the
CourseDock video: it shows one question of the Fall 2026 final quiz (closed
2026-12-02) and its answer. Add nothing more.

## Deploy

GitHub Pages serves the repository root as it is:

1. Push this repository to GitHub.
2. In Settings → Pages, set the source to "Deploy from a branch", branch
   `main`, folder `/ (root)`. The custom domain is read from `CNAME`.
3. At the DNS provider of `data8014.com`, add a `CNAME` record from `intro` to
   `<owner>.github.io`, where `<owner>` is the GitHub user or organization
   that owns the repository.
4. Once GitHub has issued the certificate, tick "Enforce HTTPS".
