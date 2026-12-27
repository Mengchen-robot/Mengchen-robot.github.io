# Mengchen Ma

[Academic homepage](https://mengchen-robot.github.io/) · [Research blog](https://mengchen-robot.github.io/blog/)

Built with Astro, Markdown, and MDX. GitHub Actions deploys `main` to GitHub Pages.

## Local development

Use Node.js 24 and pnpm 11.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
```

## Writing

```sh
pnpm run new my-first-post "My First Post"
```

Edit `src/content/blog/my-first-post.md`. Set `draft: false` and push to `main` to publish.

## Credits

Design adapted from [Academic Pages](https://github.com/academicpages/academicpages.github.io) and [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) ([license](LICENSE)).
Icons from [Font Awesome Free](https://fontawesome.com/license/free), [Academicons](https://jpswalsh.github.io/academicons/), and [OOjs UI](https://commons.wikimedia.org/wiki/File:OOjs_UI_icon_academic-progressive.svg).
