# Publishing an article

1. In GitHub, open the `content/` folder and the folder for the submenu (for example `content/intelligence/emerging-cyber-threats/`).
2. Choose Add file, Create new file. Name it `your-article.md`.
3. Paste in `content/_TEMPLATE.md`, fill in the fields and write the article below the second `---` line.
4. Set `draft: false`, then Commit changes.
5. Cloudflare Pages rebuilds automatically. After a minute or two the article appears at `/articles/<slug>/`, in its submenu page, its section page and the homepage.

The `category` and `subcategory` must match the menu names exactly. If something is wrong, the Cloudflare build fails and the log names the file and the field to fix. The live site stays on the last good version.

## Accuracy rules

- Every article ends with a sources list. Paraphrase sources; do not copy their text.
- Label confirmed facts, reported claims and your own analysis separately.
- Note what you could not verify. Never invent CVE numbers, figures or incident details.
