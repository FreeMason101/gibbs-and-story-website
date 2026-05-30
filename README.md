# Gibbs & Story Realty Group — Starter Website

**Client:** Troy (Gibbs & Story Realty Group · eXp Realty)**  
**Focus:** Military real estate, Fort Lee, VA · Prince George County  
**Built:** May 2026 · Jason's Consulting  

---

## File Structure

```
website/
├── index.html          ← Homepage
├── buyers.html         ← Military Buyer Guide + VA Calculator
├── sellers.html        ← PCS Seller Guide
├── listings.html       ← IDX Listings (embed placeholder)
├── resources.html      ← VA loans, BAH, PCS checklist, SCRA, area guide
├── about.html          ← Team + company info
├── contact.html        ← Contact form + map
├── css/
│   └── style.css       ← All styles
├── js/
│   └── main.js         ← Nav, form, calculator, search
└── README.md           ← This file
```

---

## Setup Steps Required (Troy Must Complete)

### 1. Contact Form → Email + Google Sheets

The contact form on `contact.html` submits to a Google Apps Script endpoint.

**Step 1 — Create the Google Sheet:**
1. Open Google Sheets, create a new sheet named "Gibbs & Story Leads"
2. Add these headers in Row 1:
   `Submitted At | First Name | Last Name | Email | Phone | Interest | Branch | Timeline | Budget | VA Loan | Message`

**Step 2 — Create the Apps Script:**
1. In the Sheet, go to Extensions → Apps Script
2. Paste this code:

```javascript
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    sheet.appendRow([
      data.submitted_at || new Date().toISOString(),
      data.firstName || '',
      data.lastName || '',
      data.email || '',
      data.phone || '',
      data.interest || '',
      data.branch || '',
      data.timeline || '',
      data.priceRange || '',
      data.vaLoan || '',
      data.message || ''
    ]);
    
    // Send email notification to Troy
    MailApp.sendEmail({
      to: 'TROY_EMAIL@gmail.com',   // ← Replace with Troy's email
      subject: '🏠 New Lead: ' + (data.firstName || '') + ' ' + (data.lastName || ''),
      body: [
        'New contact form submission from gibbsandstory.com',
        '',
        'Name: ' + data.firstName + ' ' + data.lastName,
        'Email: ' + data.email,
        'Phone: ' + data.phone,
        'I am a: ' + data.interest,
        'Branch: ' + data.branch,
        'Timeline: ' + data.timeline,
        'Budget: ' + data.priceRange,
        'VA Loan: ' + data.vaLoan,
        '',
        'Message:',
        data.message,
        '',
        '---',
        'Submitted: ' + data.submitted_at
      ].join('\n')
    });
    
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

**Step 3 — Deploy:**
1. Click Deploy → New Deployment
2. Select Type: Web App
3. Execute as: Me (your Google account)
4. Who has access: Anyone
5. Click Deploy → Copy the Web App URL

**Step 4 — Add URL to contact.html:**
In `contact.html`, find this line:
```html
data-endpoint="YOUR_GOOGLE_APPS_SCRIPT_URL"
```
Replace `YOUR_GOOGLE_APPS_SCRIPT_URL` with your deployed script URL.

---

### 2. IDX Feed (iHouseweb)

The listings page has a placeholder for your IDX embed.

1. Log in to your **iHouseweb** account at iHouseweb.com
2. Go to **Listings → IDX Widgets** or **Embed Code**
3. Copy your embed script or iframe code
4. Open `listings.html`
5. Find the `<div class="idx-container" id="idx-feed">` section
6. Replace the entire contents of that div with your IDX embed code

**Alternative IDX Providers** (if switching from iHouseweb):
- **Showcase IDX** — excellent UI, strong military market support
- **iHomefinder** — solid option, easy embed
- **Real Geeks** — full CRM + IDX combo

---

### 3. Update Agent Bios and Photos

In `about.html`, replace the placeholder agent cards:
- Update `[Lead Agent Name]` with Troy's name
- Add a professional headshot (place in an `images/` folder, reference as `<img src="images/troy.jpg" />`)
- Add a real bio
- Add team member names and photos

---

### 4. Add Real Contact Email

In `about.html` and `contact.html`, replace:
```
[Email to be added by Troy]
```
With Troy's actual email address.

---

### 5. Hosting Options (Recommended)

This is a static site — no server needed. Easiest hosting options:

| Option | Cost | Setup |
|--------|------|-------|
| **Netlify** | Free | Drop folder, done. Custom domain easy. |
| **GitHub Pages** | Free | Requires GitHub account |
| **Cloudflare Pages** | Free | Fast, global CDN |
| **GoDaddy / Namecheap hosting** | ~$3/mo | If Troy already has hosting |

**Recommended:** Netlify — drag and drop the `website/` folder at netlify.com/drop

---

### 6. Domain

If Troy wants to use a custom domain (e.g. `gibbsandstory.com`):
1. Purchase domain at Namecheap, GoDaddy, or Google Domains (~$12/yr)
2. Point DNS to your hosting provider
3. Netlify and Cloudflare Pages both have free SSL certificates

---

## What's Placeholder / What Troy Needs to Provide

| Item | Status |
|------|--------|
| Team name | ✅ Gibbs & Story Realty Group |
| Phone | ✅ 804-454-7500 |
| eXp Realty affiliation | ✅ Included |
| Fort Lee market focus | ✅ Full content |
| VA loan content | ✅ Complete |
| BAH tables | ✅ Estimates (verify annually) |
| Military resources | ✅ Links to official sources |
| IDX embed | ⚠️ Placeholder — Troy adds iHouseweb code |
| Contact form endpoint | ⚠️ Placeholder — Troy deploys Apps Script |
| Agent photos | ⚠️ Placeholder — Troy provides headshots |
| Agent bios | ⚠️ Placeholder — Troy writes/provides |
| Team email address | ⚠️ Placeholder — Troy adds |
| Logo | ⚠️ Troy provides — add to navbar |
| Color scheme | ✅ Navy/Gold (can match existing branding) |
| Hero images | ⚠️ Optional — can add property/military photos |

---

## Color Palette

| Variable | Color | Use |
|----------|-------|-----|
| `--navy` | `#1C3557` | Primary navy |
| `--gold` | `#C9972A` | Accent gold |
| `--navy-dark` | `#0F1E33` | Dark sections |
| `--white` | `#FFFFFF` | Backgrounds |
| `--off-white` | `#F8F9FB` | Alt sections |

To match Troy's existing branding, update these values in `css/style.css` at the `:root` block.

---

## Next Steps (Conversation)

1. Review the site — open `index.html` in a browser
2. Discuss: Does the military tone/content match what Troy wants?
3. Confirm IDX provider (stick with iHouseweb or switch?)
4. Decide on hosting platform
5. Get Troy's actual photos, bios, and email
6. Add social media links (Facebook, Instagram)
7. Add Google Analytics / Facebook Pixel for lead tracking
8. Discuss CRM beyond Google Sheets (options: HubSpot Free, Follow Up Boss, LionDesk)
