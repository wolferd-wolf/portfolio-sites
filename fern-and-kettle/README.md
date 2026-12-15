# Fern & Kettle — Neighborhood Café Website

Built by **cline** for **Draft Works**.

A responsive, single-page static website for a neighborhood café featuring a turnable 4-page book menu, in-café QR table ordering, animated slide-out side drawer, table booking, and UPI payment handoff.

---

## Features

- **80/10/10 Natural Palette**:
  - 80% Greenish-white ground (`#E9EFDF`, `#F2F7E8`)
  - 10% Forest greens (`#2F5D3A`, `#1B3B24`)
  - 10% Earthy roast brown (`#5C3B24`)
- **4-Page Turnable Book Menu**:
  - 3D page turns with realistic 92° perspective lift, dynamic shadow drop, and swipe/keyboard/tab controls.
  - 15 dish cards with 16:10 photography, tabular pricing, and direct quantity/add controls.
- **In-Café Table QR Scanning**:
  - Scanning a table QR code (e.g. `http://localhost:8943/?table=4`) automatically detects the table, shows a welcome toast, pins an active table badge to the header, and opens the drawer with that table selected.
  - One-click "Simulate scanning Table 4 QR" button in the Scan section.
- **Animated Side Drawer**:
  - Slides in smoothly from the right edge (`transform: translateX(103%)` to `0`) without opening a separate page or reloading.
  - 3-step ordering wizard: **Menu** → **Cart & details** → **UPI Payment**.
- **Table Booking**:
  - Integrated into the same side drawer (accessible from header, hero, and visit sections) with date, time, party size, and booking confirmation slip.
- **UPI Payment App Handoff**:
  - Generates the shop's UPI QR code image and displays the UPI ID (`fernandkettle@upi`).
  - Includes a direct deep link (`upi://pay?pa=...&am=...`) that automatically opens GPay, PhonePe, Paytm, or BHIM on mobile with the total filled in.
- **Ambient Kinetic FX**:
  - Canvas particle engine with floating tea/coffee motes and interactive cursor wake, toggleable via the header button and adhering to `prefers-reduced-motion`.

---

## Running Locally

Run a simple HTTP server in this directory:

```bash
# Python
python -m http.server 8943

# Or Node.js
npx serve -l 8943
```

Then open [http://localhost:8943/](http://localhost:8943/) or test table QR scanning with [http://localhost:8943/?table=4](http://localhost:8943/?table=4).
