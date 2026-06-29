'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import ClientsList from './clients-list'
import DepositForm from './deposit-form'
import PaymentForm from './payment-form'
import StatsCard from './stats-card'
import { LogOut } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'

interface DashboardStats {
  totalDeposited: number
  totalReceived: number
  totalPending: number
  totalClients: number
  pendingDeposits: number
}

interface Client {
  id: number
  name: string
  phoneNumber: string
  idNumber?: string
  location?: string
  createdAt: Date
  updatedAt: Date
}

export default function DashboardClient({
  initialStats,
  initialClients,
  userName,
}: {
  initialStats: DashboardStats
  initialClients: Client[]
  userName: string
}) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'clients' | 'deposit' | 'payment'>('dashboard')
  const router = useRouter()

  const handleLogout = async () => {
    await authClient.signOut()
    router.push('/sign-in')
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">M-Pesa Agent</h1>
              <p className="text-sm text-slate-300">Welcome, {userName}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-700"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="border-b border-slate-700 bg-slate-800/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'clients', label: 'Clients' },
              { id: 'deposit', label: 'Record Deposit' },
              { id: 'payment', label: 'Record Payment' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`border-b-2 px-1 py-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-400'
                    : 'border-transparent text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                <StatsCard
                  label="Total Deposited"
                  value={`KES ${initialStats.totalDeposited.toLocaleString('en-KE', { minimumFractionDigits: 2 })}`}
                  color="blue"
                />
                <StatsCard
                  label="Total Received"
                  value={`KES ${initialStats.totalReceived.toLocaleString('en-KE', { minimumFractionDigits: 2 })}`}
                  color="green"
                />
                <StatsCard
                  label="Total Pending"
                  value={`KES ${initialStats.totalPending.toLocaleString('en-KE', { minimumFractionDigits: 2 })}`}
                  color="yellow"
                />
                <StatsCard
                  label="Loyal Clients"
                  value={initialStats.totalClients}
                  color="purple"
                />
                <StatsCard
                  label="Pending Deposits"
                  value={initialStats.pendingDeposits}
                  color="red"
                />
              </div>

              {/* Quick Actions */}
              <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
                <h2 className="mb-4 text-lg font-semibold text-white">Quick Actions</h2>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={() => setActiveTab('clients')}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    Manage Clients
                  </Button>
                  <Button
                    onClick={() => setActiveTab('deposit')}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Record Deposit
                  </Button>
                  <Button
                    onClick={() => setActiveTab('payment')}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    Record Payment
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'clients' && <ClientsList initialClients={initialClients} />}

          {activeTab === 'deposit' && <DepositForm initialClients={initialClients} />}

          {activeTab === 'payment' && <PaymentForm />}
        </div>
      </main>
    </div>
  )
}
