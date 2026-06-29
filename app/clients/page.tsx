import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import ClientsManager from '@/components/clients-manager'
import Navigation from '@/components/navigation'

export const metadata = {
  title: 'Manage Clients - M-Pesa Agent',
  description: 'Manage your loyal clients and their information',
}

export default async function ClientsPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  const demoClients = [
    { id: 1, name: 'James Kipchoge', phoneNumber: '+254712345678', idNumber: '12345678', location: 'Nairobi', createdAt: new Date(), updatedAt: new Date() },
    { id: 2, name: 'Mary Wanjiru', phoneNumber: '+254798765432', idNumber: '87654321', location: 'Mombasa', createdAt: new Date(), updatedAt: new Date() },
    { id: 3, name: 'David Mwangi', phoneNumber: '+254723456789', idNumber: '11223344', location: 'Kisumu', createdAt: new Date(), updatedAt: new Date() },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <Navigation userName={session.user.name || session.user.email} />
      <div className="flex-1 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Manage Clients
            </h1>
            <p className="text-slate-400 mt-2">
              Add, view, and manage all your loyal M-Pesa clients
            </p>
          </div>
          <ClientsManager initialClients={demoClients} />
        </div>
      </div>
    </div>
  )
}
