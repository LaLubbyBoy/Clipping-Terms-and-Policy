# LALUBBYCLIPPER — Legal Information Website

Official static legal landing page for **LALUBBYCLIPPER**, providing publicly accessible, shareable URLs for the platform's **Terms of Service** and **Privacy Policy**.

This website is built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** with zero frameworks, no backend, no build steps, and no external API dependencies.

---

## Project Structure

```text
lalubbyclipper/
├── index.html
├── style.css
├── script.js
├── README.md
└── public/assets/aistudio/Gemini_Generated_Image_1xsx2t1xsx2t1xsx_4e430cd3.jpg
```

---

## Operator & Legal Details Included

The legal documents in `index.html` are configured for:

- **Operator / Legal Entity:** LALUBBYCLIPPER LLC
- **Contact & Privacy Email:** `amaudeaghablessing20@gmail.com`
- **Governing Law & Hosting Region:** Nigeria
- **Data Retention Schedule:** 90 days
- **Liability Cap:** NGN 10,000

---

## How to Deploy on GitHub Pages

### 1. Create a GitHub Repository

1. Sign in to your GitHub account at [github.com](https://github.com).
2. Click the **+** icon in the top-right corner and select **New repository**.
3. Enter a repository name such as `lalubbyclipper`.
4. Set the repository visibility to **Public** (required for free GitHub Pages hosting).
5. Click **Create repository**.

### 2. Upload the Project Files

You can upload the files directly through the GitHub web interface or push them via Git:

**Option A — GitHub Web Upload:**
1. Open your newly created `lalubbyclipper` repository.
2. Click **Add file** → **Upload files**.
3. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets/` folder (place the logo at `assets/aistudio/Gemini_Generated_Image_1xsx2t1xsx2t1xsx_4e430cd3.jpg` at the root if serving directly without Vite).
4. Enter a commit message (e.g., `Add LALUBBYCLIPPER legal website`) and click **Commit changes**.

**Option B — Git CLI:**
```bash
git init
git add index.html style.css script.js README.md
git commit -m "Add LALUBBYCLIPPER legal website"
git branch -M main
git remote add origin https://github.com/yourusername/lalubbyclipper.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. In your GitHub repository, click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment** → **Source**, select **Deploy from a branch**.
4. Under **Branch**, select **main** and choose the **`/ (root)`** folder.
5. Click **Save**.

### 4. Obtain Your Public Website URL

1. Wait 1–2 minutes for GitHub Pages to publish the site, then refresh the **Settings → Pages** screen.
2. Your live site URL will appear at the top of the Pages settings panel in this format:
   ```text
   https://yourusername.github.io/lalubbyclipper/
   ```

### 5. Access the Terms of Service URL

Use the direct anchor URL below for platform submissions (such as TikTok Developer Portal) and public links:

```text
https://yourusername.github.io/lalubbyclipper/#terms
```

### 6. Access the Privacy Policy URL

Use the direct anchor URL below for platform submissions and public links:

```text
https://yourusername.github.io/lalubbyclipper/#privacy
```

---

## Local Preview

Because the website is 100% static with no build step, you can also open `index.html` directly in any modern web browser (`File → Open File...`) to preview and test all sections and anchor links locally.
