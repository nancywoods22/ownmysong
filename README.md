# ownmysong — how to put this online (no coding needed)

This folder is your website. It does two things right now:
1. Shows the form where a customer describes their child.
2. Writes the song lyrics, then lets the customer edit and approve them.

Your Anthropic key is **never** inside the website. It lives in a private
settings box on Render, and the site reads it from there. That's why it's safe.

You'll do this in three short stages. No command line, all point-and-click.

---

## Stage 1 — Put the files on GitHub (the code's home)

GitHub is just online storage for the code. Render reads from it.

1. Go to **github.com** and make a free account (or sign in).
2. Click the **+** in the top-right, choose **New repository**.
3. Name it **ownmysong**, leave it Public, click **Create repository**.
4. On the next page, click the link **"uploading an existing file."**
5. Drag **all the files from this folder** into the upload box:
   - `server.js`
   - `package.json`
   - `.gitignore`
   - `.env.example`
   - `README.md`
   - the whole `public` folder (with `index.html` inside it)
6. Click **Commit changes**. Done. Your code now lives on GitHub.

> Do NOT upload a `.env` file or your key. The key goes in Render in Stage 2.

---

## Stage 2 — Connect Render and add your key

1. Go to **render.com** and sign in to your account.
2. Click **New +** → **Web Service**.
3. Connect your GitHub and pick the **ownmysong** repository.
4. Render fills most of it in. Confirm these settings:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Scroll to **Environment Variables** (or the **Environment** tab) and add one:
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** paste your saved Anthropic key (the long `sk-ant-...` line)
6. Click **Create Web Service**. Render builds it and gives you a web address
   like `https://ownmysong.onrender.com`. Open it — your form is live.

> The key sits only in this Environment box. It is not in the code and not
> on the page. If you ever want to rotate it, change it here and nowhere else.

---

## Stage 3 — Point your domain (when you're ready)

1. In your Render web service, open **Settings → Custom Domains**.
2. Add **ownmysong.com**.
3. Render shows you a couple of DNS records to copy into wherever your domain
   is registered. Paste them in, and ownmysong.com goes live. (You can skip
   this at first and just test on the onrender.com address.)

---

## Everyday use

- Change something in the code? Re-upload the file to GitHub and Render
  redeploys on its own within a minute.
- Your key balance lives in the Anthropic Console. The free $5 covers a huge
  amount of testing; add a card there only when real orders start flowing.

## What's next (we build these on top of this same service)

1. The approval email/text that sends the lyrics to the customer.
2. The Suno connection that turns approved lyrics into the finished song.
3. Order tracking and delivery, wired into your GoHighLevel funnel.
