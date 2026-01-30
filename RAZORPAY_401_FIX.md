# How to Fix Razorpay 401 Unauthorized

**401 = Razorpay is rejecting your Key ID or Key Secret.** Do the steps below to fix it.

---

## Step 1: Get the correct keys from Razorpay Dashboard

1. Go to **https://dashboard.razorpay.com/** and log in.
2. At the **top of the page**, switch to **Test mode** (toggle must be ON for testing).
3. Click the **gear icon** (⚙️) or go to **Account & Settings**.
4. In the left menu, click **API Keys** (under "Account & Settings").
5. You will see:
   - **Key ID** – looks like `rzp_test_xxxxxxxxxxxx` (in Test mode) or `rzp_live_xxxxxxxxxxxx` (in Live mode).  
     **It must start with `rzp_test_` or `rzp_live_`.**
   - **Key Secret** – click **Generate** or **Reveal** to see it. **Copy it immediately** – it is shown only once.  
     If you already lost it, click **Regenerate** to create a new pair (then use the new Key ID and Key Secret).

**Important:** If your "Key ID" does **not** start with `rzp_test_` or `rzp_live_`, it is not the right key for the Orders API. Use only the keys from **Account & Settings → API Keys** on the Razorpay Dashboard.

---

## Step 2: Put keys in `.env.local`

1. Open the file **`.env.local`** in your project root (same folder as `package.json`).
2. Set these two lines **exactly** (no spaces around `=`, no quotes):

```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_key_secret_here
```

3. Replace:
   - `rzp_test_xxxxxxxxxxxx` with your **Key ID** from the dashboard (the one that starts with `rzp_test_` or `rzp_live_`).
   - `your_key_secret_here` with your **Key Secret** from the dashboard.
4. Save the file. Make sure there are **no extra spaces or line breaks** at the end of either line.

---

## Step 3: Restart the dev server

1. In the terminal where `pnpm dev` is running, press **Ctrl+C** to stop it.
2. Run **`pnpm dev`** again.
3. In the browser, try **Pay with Razorpay** again on the checkout page.

---

## Checklist

- [ ] I am on **https://dashboard.razorpay.com/** (not a different site).
- [ ] I am in **Test mode** (toggle at top).
- [ ] I got the keys from **Account & Settings → API Keys** (not from Payment Links, Route, or elsewhere).
- [ ] **Key ID** starts with `rzp_test_` or `rzp_live_`.
- [ ] I copied **Key Secret** when it was shown (or regenerated and copied the new one).
- [ ] I pasted Key ID into `NEXT_PUBLIC_RAZORPAY_KEY_ID` and Key Secret into `RAZORPAY_KEY_SECRET` in `.env.local`.
- [ ] I saved `.env.local` and **restarted** the dev server (`Ctrl+C` then `pnpm dev`).

If all of the above are done and you still get 401, try **Regenerate** on the API Keys page and use the **new** Key ID and Key Secret in `.env.local`, then restart the dev server again.
