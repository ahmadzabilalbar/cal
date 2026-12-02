# 📅 2026 Malaysia & Kedah Calendar

A read-only 2026 calendar for Malaysia (Kedah State), pre-loaded with National and State public
holidays — packaged as **one self-contained HTML file** you can send over WhatsApp, email or a
USB stick.

[cal26.html](cal26.html) is the whole application: markup, styles, icons, event data and logic,
about 63 KB. It makes **no network requests at all**, so it works offline, opened straight from
a phone's Downloads folder.

---

## 📲 Sharing It

1. In WhatsApp, attach `cal26.html` as a **Document** (not a photo/video).
2. The recipient taps it and it opens in their browser. No install, no internet, no account.

If a chat app refuses `.html` attachments, zip the file first, or share it from Google Drive.

---

## ✨ Features

### Year calendar

All 12 months of 2026 on one page as compact cards, with event dots, holiday and cuti markers,
and a per-month event count. Every marker is named in the Cuti & Holidays list below it.

### Kedah calendar conventions

- The week starts on **Sunday**.
- **Friday and Saturday** are treated as the weekend and highlighted accordingly.
- 19 pre-loaded 2026 public holidays, including Kedah State ones (Israk dan Mikraj,
  Hari Thaipusam, Awal Ramadan, Hari Keputeraan Sultan Kedah, and the second day of
  Hari Raya Qurban). Nuzul Al-Quran is deliberately absent — Kedah does not observe it.
- **Hari Keputeraan Sultan Kedah is 5 July 2026**, not the usual third Sunday of June. The
  state government amended it from 21 June on 7 May 2026 and moved the Hari Kelepasan Am to
  match; several holiday websites still list the old date.
- **Cuti ganti** is applied automatically. Kedah's weekly holiday is Friday and Saturday; a
  public holiday falling on a **Friday** is replaced by a *cuti ganti* on the following
  **Sunday**, the next working day. A holiday falling on a **Saturday** gets no replacement.
  For 2026 that yields two extra days:

  | Public holiday | Falls on | Cuti ganti |
  | --- | --- | --- |
  | Hari Pekerja — 1 May | Friday | **Sunday 3 May 2026** |
  | Hari Krismas — 25 Dec | Friday | **Sunday 27 Dec 2026** |

  These are generated at startup by `applyCutiGanti()` rather than hardcoded, so they stay
  correct if you edit the `HOLIDAYS` list. They appear everywhere a holiday does — badges,
  Cuti & Holidays list — labelled `(Cuti Ganti)`.

### Cuti sekolah (school holidays)

Kedah is in **Kumpulan A** of the KPM academic calendar, together with Kelantan and Terengganu —
note that Johor is in Kumpulan B for 2026, so the more widely published Kumpulan B dates do
*not* apply here. Dates come from **Surat Siaran KPM Bil. 3/2025, Kalendar Akademik 2026**
(Lampiran A and C).

| Cuti sekolah | Dates | Days |
| --- | --- | --- |
| Cuti Akhir Persekolahan 2025 (carried into 2026) | 1 – 10 Jan | 10 |
| Cuti Perayaan Tahun Baru Cina | 15 – 16 Feb | 2 |
| Cuti Perayaan Hari Raya Aidilfitri | 19 Mar | 1 |
| Cuti Penggal 1 | 20 – 28 Mar | 9 |
| Cuti Pertengahan Tahun | 22 May – 6 Jun | 16 |
| Cuti Penggal 2 | 28 Aug – 5 Sep | 9 |
| Cuti Perayaan Deepavali | 9 Nov | 1 |
| Cuti Akhir Persekolahan | 4 – 31 Dec | 28 |

School terms for reference: **Penggal 1** runs 11 Jan – 19 Mar and 29 Mar – 21 May;
**Penggal 2** runs 7 Jun – 27 Aug and 6 Sep – 3 Dec.

KPM grants Kumpulan A a third CNY day on **19 February**, but in Kedah that date is already the
Awal Ramadan public holiday, so it is listed once as the public holiday rather than twice.

School holidays are shown in **teal**, distinct from the amber of public holidays, so a day that
is both reads clearly. They appear as a tint and underline on the calendar and as a banner in
the Cuti & Holidays list below the calendar.

To change them, edit the `SCHOOL_HOLIDAYS` list in the `<script>` block. Each entry is a
`{ start, end, name }` range, expanded to individual days at startup, so a one-day holiday just
uses the same date for both.

The first entry is the one piece **not** read straight off the 2026 circular: since the school
year opens on 11 January, 1 – 10 January are necessarily still the 2025 year-end break. It is
included because otherwise January would look like a normal school period.

### Cuti semester KV (Kolej Vokasional)

Semester breaks for **DIPLOMA TAHUN 1, KOHORT 2026** — the 2026 Diploma intake, Semester 1 then
Semester 2. Source: *Takwim Pengajian Akademik Kolej Vokasional* (Lampiran 1, lulus Senat
09/12/2025), covering Sesi II 2025/2026 and Sesi I 2026/2027.

| Cuti semester | Dates (Kedah) | Published (Kumpulan B) | Weeks |
| --- | --- | --- | --- |
| Cuti Semester (Diploma Sem 1) | 24 May – 4 Jun | 25 May – 5 Jun | 20–21 |
| Cuti Semester (Diploma Sem 1) | 30 Aug – 3 Sep | 31 Aug – 4 Sep | 34 |
| Cuti Semester Murid (Diploma Sem 1) | 11 – 15 Oct | 12 – 16 Oct | 40 |
| Cuti Semester (Diploma Sem 2) | 6 – 30 Dec | 7 – 31 Dec | 48–51 |

**The dates are shifted one day earlier than the published table.** Footnote 2 of the takwim
states that Kumpulan A colleges — Kedah, Kelantan and Terengganu — *"bermula satu (1) hari lebih
awal"*. The table is printed on the Kumpulan B Monday–Friday week; Kedah runs Sunday–Thursday,
so every break here starts on a Sunday and ends on a Thursday.

For reference, this cohort registers on **12 May 2026**, with orientation week 11–15 May
(published) and Semester 2 beginning in week 41.

KV breaks are shown in **violet**, separate from the teal of school holidays and the amber of
public holidays, so December — where all three overlap — still reads clearly. Edit the
`KV_BREAKS` list in the `<script>` block to change them; the format matches `SCHOOL_HOLIDAYS`.

> If you need a different cohort (SVM, or another intake year), the takwim has a separate column
> for each and the dates differ — say which and they can be swapped in.

### Cuti & Holidays list

Directly below the calendar, every marker on it is named and grouped by month:

- **Cuti Umum** (amber) — the 21 public holidays, including the two cuti ganti.
- **Cuti Sekolah** (teal) — the 9 KPM school holiday ranges.
- **Cuti Semester KV** (violet) — the 4 Kolej Vokasional semester breaks.

Single days show as `17 Sat`; multi-day ranges show as `Mar 20 – Mar 28`. A colour legend sits in
the section header, matching the tints used on the calendar. Tapping any row scrolls to that date.
The layout is deliberately dense: months flow through as many columns as the screen allows and
pack against each other, so the whole year fits in one glance.

### Viewing events

- Every holiday and cuti is named in the **Cuti & Holidays** list below the calendar, so nothing
  depends on hovering for a tooltip — it reads the same on a phone as on a desktop.
- Tapping a row in either list scrolls the calendar to that date and pulses it.
- Days with events are marked with a glowing dot in Year view; each month card shows how many
  events it contains.

### Everything else

- **Dark / light theme** toggle, remembered between visits.
- **Today** is outlined on the calendar automatically.
- **Print** — hides the chrome, lays the 12 months out 3-across, then prints the Cuti & Holidays list on a following page.
- **Responsive** down to phone width; the holiday list collapses to a single column.
- All text is escaped before it reaches the DOM.

---

## ✏️ Editing the Calendar

Everything lives inside `cal26.html`. Open it in any text editor (VS Code, Notepad++) and search
for the block you need — then re-send the file to share the update.

### Events

With the All Events list removed, events no longer have a list to appear in. `EVENTS_DATA` now
only **marks a day with a dot** on the calendar and feeds the "N events" count on that month's
card — no event text is displayed anywhere. Only the presence of an entry matters:

```js
const EVENTS_DATA = {
  "2026-07-22": [
    { "title": "Kedah Digital Economy Briefing" }
  ]
};
```

Extra fields such as `time`, `category` and `description` are still accepted and stored, but
nothing renders them. Keys are dates in `YYYY-MM-DD` format; days with no events can be left
out. Mind the JSON-style syntax — a missing comma or quote will stop the calendar rendering.

### Holidays

Find `const HOLIDAYS` — a flat `"YYYY-MM-DD": "Name"` mapping.

---

## 🌐 Hosting It Instead

The same file works unchanged on a web server, since it has no dependencies to resolve:

- **XAMPP** — it already sits in `htdocs`, so visit `http://localhost/cal/cal26.html`.
- **GitHub Pages** — push, then **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
  The calendar goes live at `https://YOUR_USERNAME.github.io/YOUR_REPO/cal26.html`.

Note the filename in both URLs: since the file is no longer called `index.html`, neither a web
server nor GitHub Pages will serve it automatically at the bare folder URL. If you would rather
it loaded from `.../cal/` directly, rename it back to `index.html` or add a copy under that name.

---

## 🛠️ How It's Built

- **Vanilla HTML/CSS/JS**, no framework, no build step, no dependencies.
- **Icons** are an inline SVG sprite (`<symbol>`-style `<defs>` + `<use>`), not an icon font —
  so nothing has to download before the buttons become readable.
- **Fonts** use the device's system stack (San Francisco, Roboto, Segoe UI), preferring Inter
  and Outfit if they happen to be installed.
- **Theming** via CSS custom properties; `DocumentFragment` batching keeps rendering to a single
  DOM write per view.
- `localStorage` stores a single display preference, `calendar_theme`. No event data is ever
  written.

---

## 🔒 Data & Privacy

The calendar sends nothing anywhere and phones home to no one — there is no analytics, no CDN,
no backend, and nothing to sign into.

The flip side of a shareable file: **the event data travels with it**. Anyone you send the file
to can read every event title, time and description inside it, and can open it in a text editor
to see the raw data. Keep private details out before sharing, and remember that a file sent over
WhatsApp can be forwarded onward.
