# SeeNaaLee Villa — website

A six-page website for SeeNaaLee Villa, Anuradhapura, built with React, Vite,
TypeScript and Tailwind CSS.

---

## 1. Run it on your computer

You need Node.js 18 or newer installed.

```bash
npm install      # only the first time
npm run dev      # starts the site at http://localhost:8080
```

To make the files you upload to your host:

```bash
npm run build    # everything ends up in the  dist  folder
npm run preview  # check the built version before uploading
```

---

## 2. The pages

| Page        | Address        | File                        |
| ----------- | -------------- | --------------------------- |
| Home        | `/`            | `src/pages/Home.tsx`        |
| About       | `/about`       | `src/pages/About.tsx`       |
| Rooms       | `/rooms`       | `src/pages/Rooms.tsx`       |
| Gallery     | `/gallery`     | `src/pages/Gallery.tsx`     |
| Experiences | `/experiences` | `src/pages/Experiences.tsx` |
| Contact     | `/contact`     | `src/pages/Contact.tsx`     |
| Not found   | anything else  | `src/pages/NotFound.tsx`    |

Routes are listed in `src/App.tsx`. The header and footer are added once, in
`src/components/layout/Layout.tsx`, so every page gets them automatically.

---

## 3. Changing the content — start here

**Almost everything you will want to edit is in one file: `src/data/site.ts`.**

| What you want to change                  | Where in `site.ts` |
| ---------------------------------------- | ------------------ |
| Phone, WhatsApp, email, address          | `site`             |
| Menu items at the top                    | `navLinks`         |
| Rooms, prices, features                  | `rooms`            |
| The four "what a stay feels like" points | `promises`         |
| The thin facts strip                     | `highlights`       |
| Guest reviews                            | `testimonials`     |
| The five service columns                 | `services`         |
| Gallery photos and captions              | `gallery`          |
| Places to visit nearby                   | `experiences`      |

Change a price there and it updates on the home page, the rooms page and the
footer at the same time.

### Adding your own photos

1. Put the image file into `src/assets/` (for example `pool.jpg`).
2. Open `src/data/site.ts` and add an import at the top:

   ```ts
   import pool from "@/assets/pool.jpg";
   ```

3. Use it wherever you need it, for example in the `gallery` list:

   ```ts
   { src: pool, caption: "The garden" },
   ```

Right now the site reuses the four photos that came with the project. Real
photos of each room will make the biggest difference to how it looks.

---

## 4. Changing the colours

All colours live at the top of `src/index.css` as CSS variables.

| Name    | Colour    | Used for                       |
| ------- | --------- | ------------------------------ |
| `ink`   | `#181F0F` | footer, dark bands             |
| `olive` | `#303725` | header bar                     |
| `moss`  | `#768357` | buttons and links              |
| `sage`  | `#CAD5B7` | small highlights on dark green |
| `cream` | `#F0EDE8` | page background                |
| `beige` | `#E8E0D3` | alternate section background   |

They are written as HSL numbers (hue, saturation, lightness) because Tailwind
needs them that way. Change one value and it updates everywhere.

Headings use Playfair Display, body text uses DM Sans. Both are loaded from
Google Fonts at the top of `src/index.css`.

---

## 5. How the enquiry form works

There is no booking database. The form in `src/components/InquiryForm.tsx`
collects the guest's details, builds a readable message and opens WhatsApp with
it ready to send. There is also a link that opens the same message as an email.

Nothing is stored anywhere, so there is nothing to maintain and no keys to
protect. To change the number that receives it, edit `whatsapp` in
`src/data/site.ts` (digits only — no `+` and no spaces).

---

## 6. Uploading to your host — important

Because the site now has real pages, the host must send every address back to
`index.html`. Otherwise visiting `seenaaleevilla.com/rooms` directly, or
refreshing that page, will show a 404 error.

Three config files are included so this works out of the box:

- **cPanel / Apache** — `public/.htaccess` is copied into `dist` during the
  build. Upload the whole `dist` folder, including the hidden `.htaccess` file.
- **Netlify** — `public/_redirects` handles it.
- **Vercel** — `vercel.json` handles it.

If you use something else, look up "SPA fallback" or "history fallback" for that
host.

---

## 7. What was removed

The booking page and booking system are gone:

- `src/pages/Bookings.tsx` — deleted
- `src/components/BookingForm.tsx` — deleted
- `src/integrations/supabase/` and `supabase/` — deleted
- `.env` — deleted
- The `@supabase/supabase-js` and `@emailjs/browser` packages — removed from
  `package.json`

Nothing in the code refers to them any more, so the build is clean.
