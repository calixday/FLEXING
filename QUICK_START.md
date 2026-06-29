# M-Pesa Deposit & Payment Tracker - Quick Start

## What This System Does

A simple, clean app to track M-Pesa deposits you send to clients and payments they return.

## Main Page - Client List

**URL:** `http://localhost:3000/`

Shows all your clients with:
- ✓ Client name & phone number
- ✓ Pending amount (if any)
- ✓ Status: "Pending: KES X" or "No pending debt"

**Actions:**
- Tap any client to open their detail page
- Click "+ Add New Client" to add a new client

---

## Client Detail Page

**URL:** `http://localhost:3000/client/[client-id]`

Shows everything about ONE client:

### Status Card (Top)
- Shows "PENDING PAYMENT: KES X" (in yellow) if they owe you money
- Shows "✓ No Pending Debt" (in green) if debt is cleared

### Three Action Buttons

#### 1. Send Deposit (Green Button)
- Click to send money to this client
- Enter the amount
- Instructions appear (Till: 8765432)
- Sends you to Safaricom Business app
- When confirmed, shows as "Pending" on client's dashboard

#### 2. Mark as Paid (Blue Button)  
- Click when client pays you back
- Enter the amount received
- Clears their debt
- Dashboard updates to show "No pending debt"

#### 3. Call for Reminder (Purple Button)
- One-click dial to client's phone number
- Perfect when they're late on payment
- Opens your phone's default calling app

---

## How to Use - Step by Step

### Adding a Client
1. Go to home page (`/`)
2. Click "+ Add New Client"
3. Enter name & phone
4. Click "Add Client"

### Sending a Deposit
1. Tap on client name
2. Click "Send Deposit" button
3. Enter amount (e.g., 5000)
4. App shows instructions
5. Click to open Safaricom Business app
6. Complete the M-Pesa transaction there
7. Return & status changes to "Pending"

### Marking Payment as Received
1. Tap on client name
2. Click "Mark as Paid" button
3. Enter amount received
4. Click "Confirm Payment"
5. Debt cleared ✓

### Calling Client
1. Tap on client name
2. Click "Call for Reminder" button
3. Phone app opens with their number
4. Speak to remind about payment

---

## Data Storage

All data is saved locally in your browser's **localStorage**.
- Persists across sessions
- No internet required for basic operations
- No login needed

---

## Demo Clients

3 demo clients included:
1. **James Kipchoge** - Pending: KES 5,000
2. **Mary Wanjiru** - No debt
3. **David Mwangi** - Pending: KES 3,500

---

## Colors & What They Mean

| Color | Meaning |
|-------|---------|
| Green | Active/Action buttons, no debt |
| Yellow | Pending payment (client owes you) |
| Blue | Mark as paid action |
| Purple | Call/reminder action |

---

## Safaricom Business Details

Till Number: **8765432**
Business Phone: **+254700123456**

When client is late, use the "Call for Reminder" button to reach them quickly.

---

## Tips

- Keep client phone numbers updated
- Update pending amount whenever you send new deposit
- Mark as paid immediately when client pays (keeps data accurate)
- Use call reminder for clients who are overdue

Ready to use! Start by tapping a client name.
