# Krishna’s portfolio · GitHub edition

GitHub stores your portfolio and publishes the website. No Supabase account, email OTP, external database or separate hosting service is needed. Use a personal repository you control. Only grant write access to yourself. Anyone with repository write access can change the site directly, bypassing the editor.

## Try it without publishing

Install Node.js 24. Extract the ZIP and open PowerShell in the Portfolio folder with package.json. Run

```powershell
npm ci
npm run dev
```

Open the **Private local editor** URL printed in the terminal. It changes on every startup. With no repository configured, Save preview writes to this browser only. Refresh the local portfolio tab to see it. Preview changes do not migrate to GitHub. Use this mode to try out the controls. Press Ctrl+C to stop the server.

## Set up once on Windows

1. Install [Git for Windows](https://git-scm.com/downloads/win) and [GitHub CLI](https://cli.github.com/). Open a new PowerShell window in the extracted folder. Run `npm ci` if you skipped the preview. Review the starter content in the preview before making the repository public. The included personal details and original avatar will be public in the repository history. Confirm permission to reuse the design and photo.
2. Create a new, empty public repository on your **personal** GitHub account. For example, name it portfolio. Don't add a README on GitHub. For the commands below, substitute your username and actual repository name. Keep the spelling and case exact.
3. Connect GitHub and set up the shortcuts.

```powershell
gh auth login --hostname github.com --web --git-protocol https
gh auth setup-git
npm run setup -- YOUR-USERNAME/portfolio
```

4. Save the **private bookmark** printed by setup in a safe place. It ends in a random 64-character fragment. The other value, **EDITOR_DIGEST**, is a fingerprint of that fragment. On GitHub go to your repository → Settings → Secrets and variables → Actions → Variables → New repository variable. Name it EDITOR_DIGEST and paste only the fingerprint. Never put a GitHub token or the bookmark in this variable. Skip this step if you only want local editing. Without the variable the deployed editor shortcut stays disabled.
5. In Settings → Pages, select **GitHub Actions** as the source. If GitHub asks for a commit first, complete the next step and then enable Pages.
6. Upload the project once. If Git asks for your author name or email, configure those before committing.

```powershell
git init -b main
git add .
git commit -m "Set up GitHub portfolio"
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

7. In Actions → Publish portfolio, wait for the green check. If you changed Pages settings or EDITOR_DIGEST after the first push, choose Run workflow on main. Visit the URL in the deployment result. Test in a private browser window. The landing page has no sign-in UI. The old #editor address does not open the editor.

## Publish changes from your PC

Run `npm run dev` and open the fresh private local link printed by the terminal. Select **Open with GitHub CLI**. This checks the GitHub account already signed in on your computer. You don't enter a key in the browser. Do not expose the local development server to other devices.

The editor loads the latest content from the main branch. Make your edits and click **Publish all changes**. It commits only src/content.json to GitHub. Actions rebuilds the site automatically. Wait for the deployment to finish, then refresh the live site. You don't need to manually push each edit. The local source checkout stays at its previous version until you run `git pull --ff-only`. Pull before making further code changes. The local landing page uses that checkout. **View site** in publishing mode opens the live site.

## Optional editing from another device

Open the saved **deployed** bookmark only on your own trusted HTTPS Pages site. If you use a custom domain, change its base address while keeping the fragment. The bookmark is a convenience and can appear in browser history. It contains no GitHub credentials.

Create a [fine-grained personal access token](https://github.com/settings/personal-access-tokens/new) for your own user. Set a short expiration, select Only select repositories, select only your portfolio, and grant **Contents → Read and write**. Leave other permissions at their defaults. No workflow permission is needed. Store the token in a password manager. It grants repository content access beyond the single file used by the app.

Enter the token only in the private editor's GitHub key field. The editor sends it directly to GitHub, verifies the account owns the repository and holds the key only in tab memory. The site has no account password or second sign-in screen. Close editor when finished. Never share the key, paste it into a URL or commit it. If exposed, revoke it immediately in GitHub settings. If you share your Pages origin with other untrusted projects, use the local CLI instead.

## Content controls

- **Blogs** → New post fills today's local date. Pick a date with the calendar or use −1 day, Today and +1 day. A future date displays immediately after publication. It does not schedule publication. Up and Down change the order separately.
- Markdown and plain text are supported. Preview before publishing. Unpublished edits stay in this tab. Keep a separate copy of long drafts. The combined content limit is 950 KB. Use public HTTPS links for images and your résumé.
- **Profile** contains your personal details and social icons. Fill the GitHub, LinkedIn, Kaggle, LeetCode, Medium, YouTube, X, Google Scholar or website URLs you want to show. Leave fields blank to hide them.
- Add and reorder projects, experience, skills, interests and news. Publishing saves all sections at once.
- If two tabs edit the same version, GitHub can reject an outdated save. Copy your work before reloading the latest version. Check the GitHub commit history before retrying an interrupted save. Previous versions are available in the file history.

## Recovery

- Lost your deployed shortcut? Move the generated .env.local out of the project folder, rerun the setup command, replace EDITOR_DIGEST and run the workflow again. Setup refuses to overwrite an existing .env.local. That file contains only the repository name. Rotating the bookmark does not revoke a GitHub token.
- If local login fails, check `gh auth status` and verify the owner, repository name, main branch, and write permissions. Branch rules that block direct commits will prevent publishing.
- If a deployment fails, see Actions for the error. Visitors can still see the last successful Pages deployment while a new build is pending. GitHub Pages outages can affect the site itself.
- This package starts from the previous starter content with zero blog posts. It does not import changes from any earlier Supabase project or local preview. Keep any old data until you verify the new site.
