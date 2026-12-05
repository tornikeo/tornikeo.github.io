# tornikeo.com

The shadcn interface uses the stock Nova preset with Base UI. Jekyll renders the pages and archives. Vite builds the interface assets and the build-time shadcn renderer from `ui/`. The published HTML already contains the shadcn layout, and the browser loads the interactive gallery and image tools on demand.

With Node.js 22 and the site’s Ruby gems installed (in `.bundle/vendor`), run:

```sh
JEKYLL_ENV=production BUNDLE_PATH=.bundle/vendor bin/build-shadcn-site
```

The combined build writes the deployable static site to `_site/`. Pass Jekyll build options, such as `--destination`, after the command.

## Deployment (Cloudflare Pages only)

`tornikeo.com` is hosted exclusively on **Cloudflare Pages** (not GitHub Pages) via direct upload—pushing to GitHub does not trigger a site deploy.

After building `_site/`, deploy to production from the repository root with Wrangler:

```sh
npx wrangler pages deploy _site --project-name tornikeo --branch master
```

Run this from the repository root (without an unrelated `CLOUDFLARE_API_TOKEN` override) so Wrangler uses the `tornikeonoprishvili@gmail.com` account that owns the `tornikeo` Pages project.

## About the original Jekyll template

# tornikeo.com

My [website](https://tornikeo.com/) is built from this repository. 

## Setup

Using [docker](https://www.docker.com/):

```sh
docker compose up --build
```

View the website at [http://localhost:4000](http://0.0.0.0:4000)

