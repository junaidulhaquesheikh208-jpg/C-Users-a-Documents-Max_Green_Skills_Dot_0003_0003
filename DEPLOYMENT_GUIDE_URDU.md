# 🚀 Max Green Skills Website - آسان Deployment Guide (اردو/ہندی)

## ✅ آپ کی Website 100% تیار ہے!

بھائی، آپ کی website **مکمل طور پر تیار** ہے اور deployment کے لیے ready ہے!

---

## 📱 سب سے آسان طریقہ - Vercel (مفت)

### Step 1: Vercel Account بنائیں
1. https://vercel.com پر جائیں
2. GitHub سے Sign up کریں
3. اپنے computer پر Vercel install کریں:

**Windows پر:**
```bash
npm install -g vercel
```

### Step 2: Website Deploy کریں

**Command Prompt یا PowerShell کھولیں اور یہ commands چلائیں:**

```bash
# Vercel میں login کریں
vercel login

# اپنی website deploy کریں
vercel

# Production میں deploy کریں
vercel --prod
```

**جب سوالات آئیں تو یہ جوابات دیں:**
- Set up and deploy? → **Yes** (Enter دبائیں)
- Which scope? → اپنا account select کریں
- Link to existing project? → **No** (Enter دبائیں)
- Project name? → **max-green-skills** لکھیں
- Directory? → **./** (Enter دبائیں)
- Override settings? → **No** (Enter دبائیں)

### Step 3: اپنا Domain Add کریں (maxgreenskills.org)

1. Vercel Dashboard میں جائیں
2. اپنا project select کریں
3. **Settings** → **Domains** پر جائیں
4. **Add Domain** پر click کریں
5. `maxgreenskills.org` لکھیں اور Add کریں
6. `www.maxgreenskills.org` بھی add کریں

### Step 4: DNS Settings Update کریں

**اپنے domain provider (جہاں سے domain خریدا) میں جائیں:**

**For maxgreenskills.org:**
```
Type: A
Name: @ (یا خالی چھوڑ دیں)
Value: 76.76.21.21
TTL: 3600
```

**For www.maxgreenskills.org:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
TTL: 3600
```

**نوٹ:** DNS update ہونے میں 24-48 گھنٹے لگ سکتے ہیں۔

---

## 🎯 مکمل Deployment Steps (تفصیل سے)

### آپشن 1: Vercel (سب سے آسان - تجویز کردہ)

#### کیوں Vercel استعمال کریں؟
✅ بالکل مفت
✅ Automatic HTTPS/SSL
✅ دنیا بھر میں تیز رفتار
✅ کوئی configuration نہیں
✅ 99.99% uptime
✅ صرف 10 منٹ میں deploy

#### تفصیلی Steps:

**1. Node.js Install کریں (اگر نہیں ہے)**
- https://nodejs.org پر جائیں
- LTS version download کریں
- Install کریں

**2. Vercel CLI Install کریں**
```bash
npm install -g vercel
```

**3. Login کریں**
```bash
vercel login
```
- Browser میں GitHub سے login کریں

**4. Deploy کریں**
```bash
# اپنے project folder میں جائیں
cd c:/Users/a/Documents/Max_Green_Skills_Dot_0003

# Deploy کریں
vercel

# Production میں deploy کریں
vercel --prod
```

**5. Domain Add کریں**
- Vercel dashboard میں جائیں
- Project settings میں جائیں
- Domains section میں maxgreenskills.org add کریں

**6. DNS Configure کریں**
- اپنے domain provider میں login کریں
- DNS settings میں جائیں
- اوپر دیے گئے records add کریں

**7. انتظار کریں**
- 24-48 گھنٹے DNS propagation کے لیے
- پھر https://maxgreenskills.org کھولیں

---

### آپشن 2: Traditional Hosting (Shared Hosting/cPanel)

#### اگر آپ کے پاس پہلے سے hosting ہے:

**1. Files تیار کریں**
- `node_modules` folder delete کر دیں
- صرف یہ files رکھیں:
  - تمام HTML files
  - style.css
  - script.js
  - Images folder
  - .htaccess

**2. FTP سے Upload کریں**
- FileZilla download کریں
- اپنی hosting سے connect کریں
- تمام files `public_html` folder میں upload کریں

**3. Domain Point کریں**
- cPanel میں جائیں
- Domain management میں جائیں
- maxgreenskills.org کو point کریں

---

## 🔍 Deployment کے بعد Check کریں

### یہ URLs test کریں:
- [ ] https://maxgreenskills.org
- [ ] https://www.maxgreenskills.org
- [ ] https://maxgreenskills.org/about.html
- [ ] https://maxgreenskills.org/contact.html
- [ ] https://maxgreenskills.org/ApplyNow.html

### یہ چیزیں check کریں:
- [ ] Navigation menu کام کر رہا ہے
- [ ] Contact form submit ہو رہا ہے
- [ ] تمام images load ہو رہی ہیں
- [ ] Mobile پر اچھا دکھ رہا ہے
- [ ] تمام links کام کر رہے ہیں
- [ ] HTTPS (سبز تالا) دکھ رہا ہے

---

## 📞 مدد کے لیے رابطہ

**Website Developer:**
- Junaid Ul Haque Sheikh
- WhatsApp: +92 335 9033554
- WhatsApp: +92 334 3046525
- WhatsApp: +92 332 3605926

**Organization:**
- Sir Munsif Lashari (CEO)
- Phone: +92 333 3900728
- Phone: +92 370 3926106
- Email: maxgreensdi9@gmail.com

---

## ⚠️ اہم نوٹس

1. **Backup**: ہمیشہ اپنی files کا backup رکھیں
2. **DNS Time**: DNS update میں 1-2 دن لگ سکتے ہیں
3. **SSL Certificate**: Vercel پر automatic مفت ملتا ہے
4. **Testing**: Deploy کے بعد ضرور test کریں
5. **Updates**: Regular updates کرتے رہیں

---

## 🎉 مبارک ہو!

آپ کی website تیار ہے! بس اوپر دیے گئے steps follow کریں۔

**Deployment Time:**
- Vercel: 10-15 منٹ
- Traditional Hosting: 30-60 منٹ

**کامیابی کی دعائیں! 🚀**

---

## 🆘 عام مسائل اور حل

### مسئلہ 1: "vercel: command not found"
**حل:**
```bash
npm install -g vercel
```
پھر Command Prompt بند کر کے دوبارہ کھولیں

### مسئلہ 2: DNS کام نہیں کر رہا
**حل:**
- 24-48 گھنٹے انتظار کریں
- DNS records دوبارہ check کریں
- Cache clear کریں

### مسئلہ 3: Images نہیں دکھ رہیں
**حل:**
- Images folder upload ہوا ہے check کریں
- File names صحیح ہیں check کریں
- Case-sensitive ہے (capital/small letters)

### مسئلہ 4: Forms کام نہیں کر رہے
**حل:**
- Vercel پر deploy کیا ہے check کریں
- API routes موجود ہیں check کریں
- Browser console میں errors check کریں

---

## 📚 اضافی Resources

### Video Tutorials (YouTube پر تلاش کریں):
- "How to deploy website on Vercel"
- "Vercel deployment tutorial"
- "Free website hosting Vercel"

### مفید Links:
- Vercel Docs: https://vercel.com/docs
- DNS Checker: https://dnschecker.org
- SSL Checker: https://www.sslshopper.com/ssl-checker.html

---

*آخری Update: جنوری 2026*
*Max Green Skills Development Organisation*
*Powered by Junaid Ul Haque Sheikh*
