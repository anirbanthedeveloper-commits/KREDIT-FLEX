# KREDIT-FLEX
This is a loan applications frontend page
# KreditFlex India — Instant Personal Loan Portal 🇮🇳

A modern, responsive, single-file frontend template designed for Indian fintech platforms. **KreditFlex India** provides a seamless multi-step loan application experience complete with an interactive EMI calculator, live eligibility sync, client-side input validation, and a secure disbursement confirmation modal.

---

## 🚀 Key Features

* **Interactive Loan Calculator:** Real-time calculation of monthly EMIs, processing fees (including 18% GST), and net in-hand disbursement based on custom amounts (₹10,000 – ₹5,00,000) and tenure (3 – 36 months).
* **Live Hero Sync:** Instantly updates background credit estimation cards as users tweak loan sliders.
* **4-Step Application Wizard:** 
  1. **Amount & Tenure Customization**
  2. **KYC & Identity Verification** (PAN, Aadhaar-linked mobile, email, pincode)
  3. **Employment Details** (Salaried, Self-Employed, Freelancer income thresholds)
  4. **Bank Disbursal Details** (Account number, IFSC code, and application review summary)
* **Robust Client-Side Validation:** Inline error handling, native pattern matching for PAN (`[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}`), IFSC codes, and mobile numbers.
* **Festive & Professional Indian Fintech Theme:** Premium deep indigo trust palette (`#0B1B3D`) blended with vibrant saffron accents (`#FF6B00`) and prosperity gold (`#FFD700`).
* **Responsive Design:** Fully optimized layout for desktops, tablets, and mobile viewports.

---

## 🛠️ Tech Stack & Assets

* **Markup:** HTML5 (Semantic Structure)
* **Styling:** CSS3 (Custom Properties / CSS Variables, Flexbox, Grid, Keyframe Animations)
* **Scripting:** Vanilla JavaScript (ES6+ for state management, EMI formula calculation, dynamic DOM updates, and form validations)
* **Typography:** [Plus Jakarta Sans](https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap) via Google Fonts
* **Currency Formatting:** `Intl.NumberFormat` localized for Indian Rupee (`en-IN`) formatting.

---

## 📐 Financial Formulas Used

The portal calculates reducing-balance EMIs using standard banking formulas:

$$\text{EMI} = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}$$

Where:
* $P$ = Principal Loan Amount
* $r$ = Monthly Interest Rate (Annual Rate / 12 months, set at default $12.5\%$ p.a.)
* $n$ = Loan Tenure in Months

---

## 📁 File Structure

This project is packaged as a **zero-dependency, single-file application**, making it plug-and-play:

```text
kreditflex-portal/
└── index.html   # Contains complete HTML markup, CSS styling, and JavaScript logic
