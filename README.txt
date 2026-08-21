Maa Maheswari Photography - Admin + Gallery + Pricing

IMPORTANT: PHP hosting is required. GitHub Pages does NOT run PHP.

Files:
- index.html
- style.css
- script.js
- admin.php
- site-data.json
- gallery.json

Upload the files to PHP hosting. Keep uploads/ writable (admin.php creates it).
Admin URL: /admin.php
Username: admin
Password: Maa@1234

Features:
- Unlimited device logins (no device-count restriction)
- Gallery photo upload/delete
- Pricing edit
- Add unlimited packages
- Edit package name, price and features
- Website pricing/gallery update from site-data.json

Change the admin password in admin.php before public use.


FIX NOTE:
- The website no longer stays stuck on "Loading..." if site-data.json is slow or unavailable.
- Pricing has an immediate built-in fallback: ₹19,999 / ₹34,999 / ₹49,999.
- Gallery shows "No photos uploaded yet" when there are no gallery items.
- For live Admin uploads and automatic pricing/gallery updates, use PHP hosting. GitHub Pages cannot execute admin.php.
