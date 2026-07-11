# M-Pesa Agent Deposit & Payment Tracker

A complete M-Pesa agent deposit tracking system built with Next.js, React, and Tailwind CSS.

## Features

### Dashboard
- **Clients List** - View all your clients with their contact information
- **Total Stats** - See total pending deposits and total received payments at a glance
- **Transaction History** - Track all deposits and payments for each client
- **Quick Actions** - Mark payments as received, add new clients, or delete clients

### Deposit Management
- **One-Click Deposits** - Select a client and make a deposit immediately
- **Safaricom Integration** - Direct deep link to Safaricom Business M-Pesa app
- **Deposit Instructions** - Clear step-by-step guide for making deposits
- **Till Number Display** - Copy Safaricom Business Till (8765432) with one click
- **Transaction Recording** - Automatically records deposits as "Pending"

### Payment Tracking
- **Pending Deposits** - See deposits waiting for client repayment
- **Paid Deposits** - Track received payments with dates and amounts
- **Payment Status** - Instantly mark deposits as "Paid" when client repays
- **Color-Coded Status** - Yellow for pending, Green for paid

## How It Works

### 1. Landing Page
Visit `/` to see the welcome screen with:
- Feature highlights
- 3-step process explanation
- Quick links to start depositing

### 2. Clients Dashboard
Click **"Start Depositing Now"** to access `/clients-dashboard`

The dashboard shows:
- **Total Pending** - All deposits waiting for repayment
- **Total Received** - All payments collected
- **Client Cards** - Each client with their transaction history
- **Add New Client** - Button to register new clients

### 3. Making a Deposit
For each client, click **"Make Deposit for [Client Name]"**

You'll be taken to `/deposit?clientId=X&clientName=Y&clientPhone=Z` where you:
1. Enter the deposit amount (KES)
2. Review Safaricom Business details
3. Click **"Proceed to Deposit"**
4. Get clear instructions to:
   - Copy the Till number (8765432)
   - Open Safaricom Business app
   - Send the amount to the Till
   - Return to confirm

### 4. Marking as Paid
When the client repays:
1. Click **"Mark Paid"** on the pending deposit
2. Enter the amount received (defaults to original amount)
3. Click **"Confirm Paid"**
4. Deposit moves from pending to paid

## Client List Example

Demo data includes:
- **James Kipchoge** (+254712345678, Nairobi)
  - 5,000 KES pending
  - 3,000 KES received

- **Mary Wanjiru** (+254798765432, Mombasa)
  - 7,500 KES pending

- **David Mwangi** (+254723456789, Kisumu)
  - 4,000 KES received

## Data Storage

- **LocalStorage** - All client data and transactions stored locally
- **No Backend Required** - Works entirely in the browser
- **Persistent** - Data survives page refreshes
- **Easy Export** - Open browser DevTools to see/export client data

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 with Tailwind CSS v4
- **Components**: shadcn/ui
- **Storage**: Browser LocalStorage
- **Icons**: Lucide React

## Color Scheme

- **Primary**: Green (#16a34a) - For CTAs and received payments
- **Pending**: Yellow (#eab308) - For deposits waiting
- **Received**: Green (#16a34a) - For completed payments
- **Background**: Dark slate gradient
- **Text**: White and slate grays

## File Structure

```
app/
├── page.tsx                    # Landing page
├── clients-dashboard/
│   └── page.tsx               # Main dashboard
├── deposit/
│   └── page.tsx               # Deposit form
├── layout.tsx                 # App layout
└── globals.css                # Tailwind styles

components/
└── ui/                        # shadcn components
```

## Deployment

Ready for deployment to Vercel:
```bash
# Install dependencies
pnpm install

# Build
pnpm build

# Deploy
git push origin main
```

No environment variables required - everything works out of the box!

## Future Enhancements

- Cloud sync with Supabase
- SMS notifications
- Receipt generation
- Analytics dashboard
- Multi-user support
- CSV export
- Backup/restore

---

**Built with v0** - The AI code generation tool by Vercel
