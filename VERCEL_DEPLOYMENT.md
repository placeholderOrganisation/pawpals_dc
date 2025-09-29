# 🚀 Vercel Deployment Guide - pawpals.online

## Quick Deploy (5 minutes!)

### Step 1: Push to GitHub
```bash
# Initialize git if you haven't already
git init
git add .
git commit -m "Ready for Vercel deployment"
git branch -M main

# Create GitHub repo and push
git remote add origin https://github.com/yourusername/pawpals-daycare.git
git push -u origin main
```

### Step 2: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Next.js - just click "Deploy"!

### Step 3: Add Environment Variables
In Vercel dashboard → Project Settings → Environment Variables:

```
NEXT_PUBLIC_AMPLITUDE_API_KEY=your_amplitude_key
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_775ddm4
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_j3tc5ba
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

### Step 4: Configure Custom Domain (pawpals.online)

#### In Vercel Dashboard:
1. Go to your project → Settings → Domains
2. Add domain: `pawpals.online`
3. Add domain: `www.pawpals.online` (recommended)
4. Vercel will show you DNS records to configure

#### Configure DNS (at your domain registrar):
Add these DNS records where you registered `pawpals.online`:

```
# For root domain (pawpals.online)
Type: A
Name: @ (or leave blank)
Value: 76.76.19.61

# For www subdomain
Type: CNAME  
Name: www
Value: cname.vercel-dns.com

# Alternative: Use Vercel nameservers (easier)
# Change nameservers to:
ns1.vercel-dns.com
ns2.vercel-dns.com
```

## 🎯 Why This Setup is Perfect

✅ **Zero Cost**: Completely free hosting
✅ **Lightning Fast**: Global CDN + Edge functions  
✅ **Auto-Deploy**: Every GitHub push = new deployment
✅ **SSL Included**: Automatic HTTPS for pawpals.online
✅ **Analytics Built-in**: Vercel Analytics + your Amplitude
✅ **Preview Deployments**: Test changes before going live

## 🔧 Post-Deployment Checklist

- [ ] Site loads at `https://pawpals.online`
- [ ] Waitlist form submits successfully
- [ ] EmailJS sends actual emails
- [ ] Amplitude tracks page views
- [ ] Toast notifications work
- [ ] Mobile responsive design looks good
- [ ] SSL certificate is active (🔒 in browser)

## 📊 Monitoring & Analytics

### Built-in Vercel Analytics
- Real-time visitors
- Page views and performance
- Core Web Vitals
- Geographic data

### Your Custom Analytics
- **Amplitude**: User behavior tracking
- **EmailJS**: Form submission monitoring
- **Vercel Logs**: Error tracking

## 🚨 Troubleshooting

### Domain Not Working?
- DNS propagation takes 24-48 hours max
- Check DNS with: `dig pawpals.online`
- Verify records at your domain registrar

### Build Failing?
- Check Vercel build logs
- Ensure all dependencies in package.json
- Environment variables set correctly

### EmailJS Not Working?
- Verify environment variables in Vercel
- Test EmailJS service in their dashboard
- Check browser console for errors

## 🔄 Development Workflow

```bash
# Make changes locally
git add .
git commit -m "Update: description"
git push origin main

# Vercel automatically:
# 1. Detects the push
# 2. Builds the project  
# 3. Deploys to production
# 4. Updates pawpals.online
```

## 🎉 Success!

Your dog daycare landing page will be live at:
- **https://pawpals.online** (your custom domain)
- **https://yourproject.vercel.app** (Vercel subdomain as backup)

The deployment includes:
- ✅ Professional landing page
- ✅ Working waitlist form with email notifications
- ✅ User analytics and tracking
- ✅ Mobile-responsive design
- ✅ Fast global delivery
- ✅ Automatic SSL certificate

**Ready to grow your dog daycare business! 🐕**