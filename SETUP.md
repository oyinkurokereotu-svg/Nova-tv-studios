# Nova TV Studios — Live Launch Guide (South Africa Edition)

Your **Nova TV Studios** web application (`C:\Users\oyink\.gemini\antigravity\scratch\nova-tv-studios`) is ready to deploy live.

---

## Step 1: Deploy Free to Vercel (Takes ~2 Minutes)
1. Create a free account at **https://github.com** and create a new repository called `nova-tv-studios`.
2. Upload/push all files from `C:\Users\oyink\.gemini\antigravity\scratch\nova-tv-studios` to that GitHub repository.
3. Create a free account at **https://vercel.com** → click **Add New Project** → select `nova-tv-studios` → click **Deploy**.
4. Vercel automatically installs dependencies, builds Next.js, and gives you a live HTTPS URL (e.g. `https://nova-tv-studios.vercel.app`) immediately.

*(Optional: Attach your custom domain like `novatvstudios.com` under Vercel → Project Settings → Domains.)*

---

## Step 2: Upload Your Real 9:16 Videos (Bunny.net Stream)
1. Sign up at **https://bunny.net** → open **Stream** → create a **Video Library** (pay-as-you-go, pennies per GB).
2. Upload your 9:16 vertical episodes and copy each video's **Video GUID**.
3. In Vercel → **Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_BUNNY_LIBRARY_ID` = your Bunny Stream Library ID
4. Open `src/data/series.ts` and paste your real series titles, synopses, character profiles, custom episode counts (`10`, `12`, `20`, etc.), free preview counts, and each episode's `bunnyVideoId`.

---

## Step 3: Connect Payments (PayPal + Apple Pay + Google Pay + Card)
For **South Africa**, **LemonSqueezy** is the easiest all-in-one payment partner because it acts as Merchant of Record, handles global sales tax/VAT automatically, accepts **PayPal, Apple Pay, Google Pay, and Cards**, and pays out to South Africa:
1. Create a store at **https://lemonsqueezy.com**.
2. Create two one-time digital products:
   - **Full Series Pass** (e.g. `$4.99`)
   - **Single Episode Unlock** (e.g. `$0.99`)
3. Add these Environment Variables in Vercel (see `.env.example`):
   - `LEMONSQUEEZY_API_KEY`
   - `LEMONSQUEEZY_STORE_ID`
   - `LEMONSQUEEZY_SEASON_PASS_VARIANT_ID`
   - `LEMONSQUEEZY_EPISODE_VARIANT_ID`
   - `LEMONSQUEEZY_WEBHOOK_SECRET`
   - *(Optional)* `PAYPAL_SEASON_PASS_URL` and `PAYPAL_SINGLE_EPISODE_URL` if you also want standalone direct PayPal buttons.
4. In LemonSqueezy → **Settings → Webhooks**, add:
   - URL: `https://your-live-domain.com/api/webhooks/lemonsqueezy`
   - Event: `order_created`

---

## Step 4: Connect Supabase (Sync Unlocks Across Phones)
1. Create a free project at **https://supabase.com**.
2. Open **SQL Editor**, paste the contents of `supabase/schema.sql`, and click **Run**.
3. Copy your Project URL, Anon Key, and Service Role Key into Vercel Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

---

## Step 5: Put Your Link in TikTok & Instagram Bios
- Point viewers from Episode 5's cliffhanger directly to:
  `https://yourdomain.com/watch/your-series-slug?ep=6`
- Or to your homepage:
  `https://yourdomain.com`
