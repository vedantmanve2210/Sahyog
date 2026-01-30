# Razorpay Payment Gateway – Where to Put Keys & Credentials

This project uses **Razorpay** for donation payments. Configure it using environment variables.

---

## 1. Get your Razorpay keys

1. Sign up / log in at [Razorpay Dashboard](https://dashboard.razorpay.com/).
2. Go to **Account & Settings** → **API Keys**.
3. Use **Test Mode** for development:
   - Click **Generate Key** (Test Mode).
   - You get **Key ID** and **Key Secret** (download and save the secret; it’s shown only once).
4. For production, switch to **Live Mode** and generate **Live** keys.

---

## 2. Where to put keys (environment variables)

Create or edit **`.env.local`** in the **project root** (same folder as `package.json`):

```env
# Razorpay – required for payment gateway
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
```

- **`NEXT_PUBLIC_RAZORPAY_KEY_ID`**  
  - Your Razorpay **Key ID** (Test or Live).  
  - Used in the **browser** to open Razorpay Checkout, so it **must** have the `NEXT_PUBLIC_` prefix.

- **`RAZORPAY_KEY_SECRET`**  
  - Your Razorpay **Key Secret** (Test or Live).  
  - Used **only on the server** (create order + verify payment).  
  - **Do not** add `NEXT_PUBLIC_`; keep it server-only.

Replace `rzp_test_xxxxxxxxxxxx` and `xxxxxxxxxxxxxxxxxxxxxxxx` with your actual Key ID and Key Secret.

---

## 3. Summary

| Variable                         | Where it’s used              | Example (fake)        |
|----------------------------------|------------------------------|------------------------|
| `NEXT_PUBLIC_RAZORPAY_KEY_ID`    | Browser (Razorpay Checkout)  | `rzp_test_AbCdEf123456` |
| `RAZORPAY_KEY_SECRET`            | Server (API routes only)     | `a1b2c3d4e5f6...`      |

- **File:** `.env.local` in project root.  
- **Restart:** After changing env vars, restart `pnpm dev` (or your dev server).  
- **Git:** `.env.local` should be in `.gitignore`; never commit real keys.

---

## 4. Flow in this project

1. User selects amount on a campaign and clicks **Donate Now** → redirected to **`/donate/checkout?campaignId=...&amount=...&campaignTitle=...`**.
2. **Checkout page** loads Razorpay script and shows order summary. On **Pay with Razorpay**:
   - Frontend calls **`/api/razorpay/create-order`** (uses `RAZORPAY_KEY_SECRET` on server).
   - Razorpay Checkout opens (uses `NEXT_PUBLIC_RAZORPAY_KEY_ID` in browser).
3. After payment, frontend calls **`/api/razorpay/verify`** (uses `RAZORPAY_KEY_SECRET` to verify signature).
4. On success → redirect to **`/donate/checkout/success`** with payment details.

---

## 5. Going live

- In Razorpay Dashboard, switch to **Live Mode** and generate **Live** API keys.
- Put the **Live** Key ID in `NEXT_PUBLIC_RAZORPAY_KEY_ID` and **Live** Key Secret in `RAZORPAY_KEY_SECRET` in your production environment (e.g. Vercel / your host’s env settings).
- Ensure your **production domain** is added and approved in Razorpay Dashboard if required for your account.
