'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Loader, ArrowDownLeft, ArrowUpRight } from 'lucide-react'

interface Transaction {
  id: number
  type: 'deposit' | 'payment'
  clientName: string
  amount: string
  date: string
  paymentMethod?: string
}

export default function TransactionsView() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [filterType, setFilterType] = useState<'all' | 'deposit' | 'payment'>(
    'all'
  )

  useEffect(() => {
    // Simulated transactions - replace with actual API call
    loadTransactions()
  }, [])

  async function loadTransactions() {
    try {
      setLoading(true)
      // TODO: Replace with actual API call
      setTransactions([])
    } catch (error) {
      console.error('Failed to load transactions:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredTransactions = transactions.filter((tx) => {
    if (filterType === 'all') return true
    return tx.type === filterType
  })

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader className="w-8 h-8 animate-spin text-blue-400 mx-auto mb-4" />
          <p className="text-slate-300">Loading transactions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Filter Buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => setFilterType('all')}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            filterType === 'all'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          All Transactions
        </button>
        <button
          onClick={() => setFilterType('deposit')}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            filterType === 'deposit'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Deposits
        </button>
        <button
          onClick={() => setFilterType('payment')}
          className={`px-4 py-2 rounded-lg font-medium transition ${
            filterType === 'payment'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
          }`}
        >
          Payments Received
        </button>
      </div>

      {/* Transactions List */}
      <div className="space-y-2">
        {filteredTransactions.length === 0 ? (
          <Card className="p-8 border-slate-700 bg-slate-800 text-center">
            <p className="text-slate-400">
              No {filterType === 'all' ? '' : filterType} transactions yet.
            </p>
          </Card>
        ) : (
          filteredTransactions.map((tx) => (
            <Card
              key={tx.id}
              className="p-4 border-slate-700 bg-slate-800 hover:bg-slate-750 transition"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-lg ${
                      tx.type === 'deposit'
                        ? 'bg-green-900/30 text-green-400'
                        : 'bg-blue-900/30 text-blue-400'
                    }`}
                  >
                    {tx.type === 'deposit' ? (
                      <ArrowDownLeft className="w-5 h-5" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="text-white font-medium">{tx.clientName}</p>
                    <p className="text-slate-400 text-sm">
                      {tx.type === 'deposit' ? 'Money Deposited' : 'Payment Received'}
                      {tx.paymentMethod && ` • ${tx.paymentMethod}`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-semibold ${
                      tx.type === 'deposit'
                        ? 'text-green-400'
                        : 'text-blue-400'
                    }`}
                  >
                    {tx.type === 'deposit' ? '-' : '+'}
                    {tx.amount}
                  </p>
                  <p className="text-slate-400 text-sm">{tx.date}</p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
