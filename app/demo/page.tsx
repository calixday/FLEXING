import DashboardClient from '@/components/dashboard-client'
import Navigation from '@/components/navigation'

export const metadata = {
  title: 'M-Pesa Agent - Demo Mode',
  description: 'Try the M-Pesa tracking system',
}

export default function DemoPage() {
  const demoStats = {
    totalDeposited: 150000,
    totalReceived: 127500,
    totalPending: 22500,
    clientCount: 8,
    pendingTransactions: 3,
  }

  const demoClients = [
    { id: 1, name: 'James Kipchoge', phoneNumber: '+254712345678', idNumber: '12345678', location: 'Nairobi', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, name: 'Mary Wanjiru', phoneNumber: '+254798765432', idNumber: '87654321', location: 'Mombasa', createdAt: new Date(), updatedAt: new Date() },
    { id: 3, name: 'David Mwangi', phoneNumber: '+254723456789', idNumber: '11223344', location: 'Kisumu', createdAt: new Date(), updatedAt: new Date() },
    { id: 4, name: 'Faith Ochieng', phoneNumber: '+254745123456', idNumber: '55667788', location: 'Nakuru', createdAt: new Date(), updatedAt: new Date() },
    { id: 5, name: 'Peter Njoroge', phoneNumber: '+254701234567', idNumber: '99887766', location: 'Eldoret', createdAt: new Date(), updatedAt: new Date() },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <Navigation userName="Demo Agent" />
      <div className="flex-1">
        <DashboardClient
          initialStats={demoStats}
          initialClients={demoClients}
          userName="Demo Agent"
        />
      </div>
    </div>
  )
}
