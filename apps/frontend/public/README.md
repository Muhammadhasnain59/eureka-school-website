# Public Assets Directory — Eureka School System

This directory (`apps/frontend/public`) is the official public static asset folder for Next.js. Any file placed here is served directly at the root URL (e.g., `http://localhost:3000/logos/logo.png`).

---

## 📁 Directory Structure

```
apps/frontend/public/
├── logos/          # School crests, official badges, and brand logos
│   └── logo.png
├── images/         # Hero banners, campus photos, sports events, facility photos
│   ├── campus-main.jpg
│   └── hero-banner.jpg
├── avatars/        # Default student and staff profile photos
│   ├── student-placeholder.jpg
│   └── staff-placeholder.jpg
├── documents/      # Printable prospectuses, admission guides, fee policy PDFs
└── uploads/        # User-uploaded student photos and B-Form documents
```

---

## 💡 How to reference images in your code:

- **Logo Image:** `<img src="/logos/logo.png" alt="Eureka School Crest" />`
- **Campus Photo:** `<img src="/images/campus-main.jpg" alt="Main Campus" />`
- **Student Avatar:** `<img src="/avatars/student-placeholder.jpg" alt="Student Avatar" />`
