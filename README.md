# Keong Seng Trading PLT — Corporate Website

Commercial Interior Fit-Out, Architectural Plaster Ceiling & Store / Office Bare-Shell Reinstatement Contractor (Malaysia).

## Customize Contact & Social Details

Edit `src/config/contactConfig.ts` to update your phone number, WhatsApp number, tender email, office address, or social media URLs.

## Publish to GitHub & Web (GitHub Pages)

1. Download or export this project folder to your computer.
2. Create a new empty repository on [GitHub](https://github.com/new) (for example, `keong-seng-trading-web`).
3. Inside the project folder, initialize Git and push to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Keong Seng Trading PLT corporate website"
   git branch -M main
   git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/<YOUR-REPO-NAME>.git
   git push -u origin main
   ```
4. In your GitHub repository, open **Settings → Pages**.
5. Under **Build and deployment → Source**, select **GitHub Actions**.
6. GitHub will automatically run `.github/workflows/deploy.yml` and publish your live site at `https://<YOUR-GITHUB-USERNAME>.github.io/<YOUR-REPO-NAME>/`.

## Alternative Free Web Hosting (Vercel / Netlify)

- **Vercel / Netlify**: Connect your GitHub repository directly. Build command: `npm run build`, Output directory: `dist`.
