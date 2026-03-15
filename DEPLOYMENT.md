# 🚀 QUICK DEPLOYMENT GUIDE

## Fastest Way to Get Your Landing Page Live

### Method 1: Vercel (RECOMMENDED - 5 minutes)

This is the easiest and fastest method with automatic SSL and CDN.

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/
   - Choose LTS version

2. **Open Terminal/Command Prompt** in the `ifjona-landing` folder

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

5. **Deploy:**
   ```bash
   vercel
   ```

6. **Follow the prompts:**
   - Login/Sign up (it will open a browser)
   - Confirm project settings (just press Enter for defaults)
   - Done! You'll get a live URL

7. **Add your custom domain** (optional):
   ```bash
   vercel --prod
   ```
   Then add your domain in Vercel dashboard

**Your site is now live! 🎉**

---

### Method 2: Netlify Drop (NO CODE REQUIRED - 2 minutes)

Perfect if you don't want to use command line.

1. **Build the project first:**
   - Open Terminal in `ifjona-landing` folder
   - Run: `npm install`
   - Run: `npm run build`

2. **Go to Netlify Drop:**
   - Visit: https://app.netlify.com/drop

3. **Drag and drop:**
   - Drag the entire `build` folder onto the page
   - Wait for upload to complete

4. **Your site is live!**
   - You'll get a URL like: `https://random-name-12345.netlify.app`
   - You can customize this in settings

5. **Add custom domain** (optional):
   - Go to Domain settings in Netlify dashboard
   - Add your domain and follow DNS instructions

---

### Method 3: cPanel/Traditional Hosting

If you have traditional web hosting:

1. **Build the project:**
   ```bash
   npm install
   npm run build
   ```

2. **Upload files:**
   - Open the `build` folder
   - Upload ALL files inside to your public_html (or www) folder via:
     - FTP (FileZilla, etc.)
     - cPanel File Manager

3. **Configure domain:**
   - Point your domain to the hosting
   - Your site is now live!

---

## Before Going Live - Checklist

- [ ] Update countdown timer to actual launch date (in `src/App.jsx`)
- [ ] Test contact form
- [ ] Update company information (address, phone, email)
- [ ] Add real social media links
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Set up contact form backend (EmailJS or your API)

---

## Contact Form Setup (Choose One)

### Option A: EmailJS (Free, Easy)

1. Sign up at: https://www.emailjs.com/
2. Create email template
3. Get your credentials
4. Install EmailJS:
   ```bash
   npm install @emailjs/browser
   ```
5. Update code in `src/App.jsx` (see README.md for code)

### Option B: Your Backend

Replace the form submission in `src/App.jsx` with your API endpoint.

---

## Need Help?

**Common Issues:**

1. **"npm not found"** → Install Node.js first
2. **Build fails** → Delete `node_modules`, run `npm install` again
3. **White screen** → Check browser console for errors
4. **Form not working** → Normal! It's set to console.log by default. Integrate with EmailJS or your backend.

---

## Updating the Site Later

1. Make changes to code
2. Run: `npm run build`
3. Re-upload the `build` folder (or redeploy with Vercel/Netlify)

---

**🎯 Recommendation:** Use Vercel for the easiest experience with automatic deployments, SSL, and global CDN. It's free for personal projects!
