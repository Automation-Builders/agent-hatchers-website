# agent-hatchers-website

Marketing site for Agent Hatchers, served at **https://agenthatchers.com**.

## Deployment

GitHub Pages, built by GitHub Actions. Every push to `main` — including a PR
merge — triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
which publishes the repo root. There is no build step; this is a vanilla static
site.

The custom domain is pinned by the [`CNAME`](CNAME) file. DNS lives at GoDaddy:

| Record | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| CNAME | `www` | `automation-builders.github.io.` |

Because the workflow publishes the repo root, anything committed here is
publicly served. Keep internal material out.

## Learn (`/learn/`)

`learn/` is the public edition of Learn, the education pages. It is written in
the Dashboard repo and built there (`npm run learn:site`); do not edit the files
here by hand. To refresh it, with the Dashboard's client dependencies installed:

```bash
python3 scripts/update-learn.py <path to a Dashboard checkout>
```

The script builds Learn, replaces `learn/`, refuses to finish if anything
private came with it (staff pages, internal hosts, server routes, source maps,
text of customer-only pages), and rewrites the Learn lines of `sitemap.xml`.
Review `git diff`, then open a pull request. Each page has its own folder, so a
page's address works on a plain reload.

## Related

`automationbuilders.ai` is the sibling site, deployed the same way from
[`automationbuilders-website`](https://github.com/Automation-Builders/automationbuilders-website).

The lead-capture forms on this site post to `n8n.automationbuilders.ai`, so they
depend on that domain staying up.
