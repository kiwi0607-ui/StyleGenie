# Style Genie — Complete Fashion E-commerce Demo

This is an upgraded front-end student-project prototype built from your uploaded project.

## Features
- Editorial fashion storefront and responsive layout
- Product catalogue with fashion photography
- Search by product name, category, colour and style
- Category filters, price and colour filters, sorting
- Product quick-view modal with demo size selector
- Add-to-bag, quantity controls, remove item and subtotal
- Wishlist hearts and browser localStorage persistence
- Demo checkout with customer details and confirmation (no payment is collected)
- Optional style profile and approximate body-shape styling suggestions
- IDM-VTON community demo embedded in the virtual try-on section
- Existing Botpress Webchat script retained from your uploaded index.html

## Run on Windows / VS Code
1. Extract this ZIP.
2. Open the extracted `Style_Genie_Complete_Website` folder in VS Code.
3. Open Terminal → New Terminal.
4. Create a virtual environment if needed:
   ```powershell
   py -m venv .venv
   .venv\Scripts\Activate.ps1
   ```
5. Install requirements:
   ```powershell
   pip install -r requirements.txt
   ```
6. Start the Flask app:
   ```powershell
   python app.py
   ```
7. Open http://127.0.0.1:5000

If PowerShell blocks activation:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.venv\Scripts\Activate.ps1
```

## Important prototype limitations
- Products, prices, sizes and checkout are sample/demo data; there is no inventory database, customer account system, order database, payment gateway or shipping integration.
- Cart and wishlist are saved in this browser only using localStorage.
- Product photos and Google Fonts load from external internet URLs; a network connection is required for those images/fonts.
- IDM-VTON is an external community-hosted demo. It may be queued, unavailable or limited by free GPU quota. The embedded app handles its own image uploads; it does not automatically receive the selected product from this store.
- Botpress embed code is retained from the uploaded project. The chatbot requires its Botpress bot to remain published and the embed configuration to be valid.
- The body-shape calculation is a simplified styling heuristic, not a medical or scientific assessment.
- Demo checkout does not charge money and does not place a real order.

## Before public launch
Use licensed product photography, verify image usage rights, add a backend/database, authentication, inventory management, secure payment gateway, order management, privacy policy, terms, returns policy and shipping integration. Do not collect real payment details in this demo.
