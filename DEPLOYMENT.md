# Put the site online

This guide takes you from the project folder to a public website, at no cost. It assumes you have never used GitHub Pages.

**Recommended: GitHub Pages.** The site is made of static files, the workflow is already included, and every later update publishes itself.

In the steps below, replace `YOUR-USERNAME` with your GitHub username and `pytorch-course` with your repository name, if you choose a different one.

## 1. Create a GitHub repository

1. Create a free account at <https://github.com> if you do not have one.
2. Open <https://github.com/new>.
3. Repository name: `pytorch-course`.
4. Choose **Public**. GitHub Pages is free for public repositories.
5. Leave the README, .gitignore and licence options **off**. The project already has them.
6. Select **Create repository**.

## 2. Turn on GitHub Pages

Do this before you upload, so the first deployment succeeds.

1. In the new repository, open **Settings**, then **Pages** in the side menu.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

There is nothing to save, and you do not need to pick a suggested workflow.

## 3. Upload the project

### Option A: GitHub Desktop (easiest)

GitHub Desktop creates the repository for you, so with this option **skip step 1** and do step 2 at the end.

1. Install [GitHub Desktop](https://desktop.github.com/) and sign in.
2. Choose **File → Add Local Repository** and select the project folder.
3. It says this is not a Git repository. Select **create a repository**, leave the licence and .gitignore choices on **None**, and confirm.
4. If files are listed under **Changes**, type a short summary and commit them to `main`.
5. Select **Publish repository**, name it `pytorch-course`, and untick **Keep this code private**.
6. On github.com, open the new repository and do step 2 of this guide.
7. The first run in the **Actions** tab will have failed, because Pages was still off. Open it and select **Re-run all jobs**.

### Option B: the terminal

This needs [Git](https://git-scm.com/downloads). Open a terminal **in the project folder**, the one that contains `package.json`, and run these one at a time:

```bash
git init -b main
```

```bash
git add .
```

```bash
git commit -m "Publish the course"
```

```bash
git remote add origin https://github.com/YOUR-USERNAME/pytorch-course.git
```

```bash
git push -u origin main
```

If Git asks who you are, run these with your details and commit again. The name and email become public in the project history. GitHub offers a private address under **Settings → Emails**.

```bash
git config --global user.name "Your Name"
```

```bash
git config --global user.email "you@example.com"
```

If Git asks for a password, your GitHub password will **not** work. Create a token at <https://github.com/settings/tokens> with the `repo` and `workflow` scopes and paste that instead, or use GitHub Desktop, which signs you in through the browser.

> Uploading by dragging files onto the GitHub website is not recommended. Finder and some browsers skip the hidden `.github` folder, and without it nothing is published.

## 4. Watch it build and deploy

1. Open the **Actions** tab. A run named **Deploy to GitHub Pages** is in progress.
2. When it has a green tick, open **Settings → Pages** to see your address:

   `https://YOUR-USERNAME.github.io/pytorch-course/`

The workflow installs the dependencies, builds the site and publishes the `dist` folder. You never upload `dist` or `node_modules` yourself.

You do not have to configure the repository name anywhere. The workflow asks GitHub for the site's path and builds with it.

## 5. Update the site

Edit the files and check the result on your computer:

```bash
npm install
```

```bash
npm run dev
```

Confirm that the final version builds:

```bash
npm run build
```

Then publish:

```bash
git add .
```

```bash
git commit -m "Describe what changed"
```

```bash
git push
```

The site updates itself after the Actions run finishes. Reload the page if you still see the old version.

## 6. Use your own domain (optional)

1. In **Settings → Pages**, enter the domain under **Custom domain** and save.
2. At your domain provider, add the DNS records described in [GitHub's guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. Open the **Actions** tab, choose **Deploy to GitHub Pages**, and select **Run workflow**. The site must be rebuilt once because its path changes from `/pytorch-course/` to `/`.
4. Back in **Settings → Pages**, tick **Enforce HTTPS** when it becomes available.

## 7. Alternatives

Both hosts read their settings from files in this project, so the defaults are correct. Upload the project to GitHub first (steps 1 and 3).

### Vercel

1. Sign in at <https://vercel.com> with your GitHub account.
2. Choose **Add New → Project** and import the repository.
3. Select **Deploy**.

### Netlify

1. Sign in at <https://www.netlify.com> with your GitHub account.
2. Choose **Add new site → Import an existing project**, then select the repository.
3. Select **Deploy**.

To upload by hand instead, run `npm run build` and drag the `dist` folder onto <https://app.netlify.com/drop>.

Free plans have usage limits, and Vercel's free plan is meant for personal, non-commercial use. Check each host's current terms.

## 8. Troubleshooting

| What you see | Why | What to do |
| --- | --- | --- |
| The Actions run fails at **configure-pages** with "Get Pages site failed" | Pages is not switched on | Do step 2, then open the failed run and select **Re-run all jobs** |
| There is no run in the Actions tab | The `.github` folder is missing, or your branch is not `main` | Check that `.github/workflows/deploy.yml` is on GitHub. Rename the branch with `git branch -M main` and push again |
| The page is blank, and the console shows 404 for files in `/assets/` | The site was built for a different path | Set **Source** to **GitHub Actions**, not a branch. For a manual build, run `BASE_PATH=/pytorch-course npm run build` |
| The address shows GitHub's own 404 page | The first deployment has not finished, or the address is wrong | Check for a green tick in Actions, and copy the address from **Settings → Pages** |
| `npm ci` fails and mentions the lock file | `package.json` changed without `package-lock.json` | Run `npm install`, then commit both files |
| `npm: command not found` | Node.js is not installed | Install the LTS version from <https://nodejs.org> |
| The build stops with "Content" problems | A lesson, quiz or link does not match | Read the listed lines. Each one names the file to fix |
| `remote origin already exists` | The remote was added before | Run `git remote set-url origin` followed by your repository address |
| Push is rejected with "fetch first" | The repository was created with a README | Run `git pull --rebase origin main`, then push again |
| The push is refused because of `workflow` scope | Your token may not change workflows | Create a token that includes the `workflow` scope |
| You still see the old version | The browser kept a copy | Reload with Ctrl+Shift+R, or Cmd+Shift+R on a Mac |

You can open the site at `https://YOUR-USERNAME.github.io/pytorch-course/lessons/autograd` directly. Every page has its own HTML file, so links to individual lessons work without special server settings.
