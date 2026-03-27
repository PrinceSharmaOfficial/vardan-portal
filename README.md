Refactor this existing project into a strict Indian Government Police Portal UI.

IMPORTANT:
Do NOT change project structure or stack (React + Tailwind).
Only transform UI/UX and layout.

---

### REMOVE THESE COMPLETELY:

* Rounded fancy cards
* Glassmorphism
* Gradients
* Modern SaaS dashboard look
* Overuse of shadows

---

### APPLY GOVERNMENT STYLE UI:

#### COLORS:

* Primary: Dark Blue (#1f2a44)
* Background: Light Khaki / Off-white (#f4f1ea)
* Alert: Red (#b02a37)
* Success: Green (#198754)

---

### LAYOUT (VERY IMPORTANT):

1. Fixed LEFT SIDEBAR:

* Dashboard
* Register Vehicle
* Recovery Update
* Checking Logs
* Logout

2. TOP HEADER:

* Title: VARDAN
* Logged in user role

3. MAIN CONTENT:

* Tables instead of cards
* Structured sections with borders
* Bold headings

---

### COMPONENT CHANGES:

#### Dashboard:

* Replace cards with rectangular stat boxes
* Add table for recent logs

#### Forms:

* Simple inputs (no floating labels)
* Labels on top
* Straight borders

#### Tables:

* Full-width
* Government style (striped rows optional)

---

### ALERT SYSTEM:

Replace any popup/modal with:

FULL WIDTH RED SECTION:

"🚨 ALERT! STOLEN VEHICLE"

Show:

* Vehicle Number
* FIR Number
* Owner Details

NO animation.

---

### FIELD USER SCREEN:

* One main search bar
* Big input box
* Search button
* Output below (table or alert block)

---

### FINAL GOAL:

Make this look like a real police internal software system used in India.

STRICT, FUNCTIONAL, SERIOUS.

NO STARTUP DESIGN.

---

Keep code clean and reusable.
Do not break functionality.
