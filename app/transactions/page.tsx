import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import TransactionsView from '@/components/transactions-view'
import Navigation from '@/components/navigation'

export const metadata = {
  title: 'Transactions - M-Pesa Agent',
  description: 'View all your deposits and payment transactions',
}

export default async function TransactionsPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    redirect('/sign-in')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col">
      <Navigation userName={session.user.name || session.user.email} />
      <div className="flex-1 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Transactions
            </h1>
            <p className="text-slate-400 mt-2">
              Track all your deposits and payment transactions
            </p>
          </div>
          <TransactionsView />
        </div>
      </div>
    </div>
  )
}
