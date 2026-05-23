# Sri Traders — Real Angular 17 App

A genuine Angular 17 standalone-component application.  
`ng serve` and `ng build` work perfectly.

---

## 🖥️ Run in VS Code

### Step 1 — Prerequisites (one-time setup)
Install these on your computer if not already installed:
- **Node.js** → https://nodejs.org (download LTS version)
- **Angular CLI** → open a terminal and run:
  ```
  npm install -g @angular/cli
  ```

### Step 2 — Open the project
1. Unzip `sri-traders-angular-app.zip`
2. Open **VS Code**
3. **File → Open Folder** → select the `sri-traders` folder

### Step 3 — Install dependencies
Open the **VS Code terminal** (`Ctrl + `` ` ``) and run:
```bash
npm install
```
*(This downloads Angular and all dependencies — takes ~1–2 minutes)*

### Step 4 — Run the app
```bash
ng serve
```
Open your browser at → **http://localhost:4200**

The app hot-reloads whenever you save any file.

---

## 🏗️ Build for production
```bash
ng build --configuration production
```
Output goes to `dist/sri-traders/browser/` — these are the files you deploy.

---

## 🚀 Deploy to GitHub Pages

### Option A — Auto-deploy with GitHub Actions (recommended)
1. Create a **public** GitHub repository
2. Push all project files to the `main` branch
3. Go to **Settings → Pages → Source → GitHub Actions**
4. Every push to `main` auto-builds and deploys!

Your live URL: `https://YOUR-USERNAME.github.io/sri-traders/`

### Option B — Manual deploy with angular-gh-pages
```bash
npm install -g angular-cli-ghpages
ng build --configuration production --base-href="/sri-traders/"
npx angular-cli-ghpages --dir=dist/sri-traders/browser
```

---

## ✏️ Update your details

Open `src/app/services/data.service.ts` and edit the `contact` object:
```ts
readonly contact = {
  address: 'Your address here',
  phone:   '+91 YOUR PHONE',
  email:   'your@email.com',
  hours:   'Mon–Sat, 9:00 AM – 7:00 PM'
};
```

All other data (products, clients, testimonials) is in the same file.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── nav/           nav.component.ts
│   │   ├── hero/          hero.component.ts
│   │   ├── stats/         stats.component.ts
│   │   ├── products/      products.component.ts
│   │   ├── clients/       clients.component.ts
│   │   ├── testimonials/  testimonials.component.ts
│   │   ├── why-us/        why-us.component.ts
│   │   ├── about/         about.component.ts
│   │   ├── contact/       contact.component.ts
│   │   └── footer/        footer.component.ts
│   ├── services/
│   │   ├── data.service.ts      ← all business data
│   │   ├── toast.service.ts     ← notifications
│   │   └── enquiry.service.ts   ← form submissions
│   ├── models/
│   │   └── data.model.ts        ← TypeScript interfaces
│   ├── app.component.ts
│   ├── app.config.ts
│   └── app.routes.ts
├── index.html
├── main.ts
└── styles.css
```
