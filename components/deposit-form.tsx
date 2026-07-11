'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { createDeposit, getDeposits } from '@/app/actions/clients'
import { Check } from 'lucide-react'

interface Client {
  id: number
  name: string
  phoneNumber: string
  idNumber?: string
  location?: string
}

export default function DepositForm({
  initialClients,
}: {
  initialClients: Client[]
}) {
  const [formData, setFormData] = useState({
    clientId: '',
    amount: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await createDeposit({
        clientId: parseInt(formData.clientId),
        amount: formData.amount,
      })

      setFormData({ clientId: '', amount: '' })
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (error) {
      alert('Error recording deposit')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="mb-6 text-2xl font-bold text-white">Record Deposit</h2>

        {success && (
          <div className="mb-6 flex items-center gap-3 rounded-lg border border-green-500/50 bg-green-500/10 px-4 py-3 text-green-400">
            <Check className="h-5 w-5" />
            <span>Deposit recorded successfully!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300">
              Select Client *
            </label>
            <select
              required
              value={formData.clientId}
              onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white focus:border-green-500 focus:outline-none"
            >
              <option value="">Choose a client...</option>
              {initialClients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name} ({client.phoneNumber})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300">
              Deposit Amount (KES) *
            </label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
              placeholder="e.g., 150"
            />
            <p className="mt-2 text-sm text-slate-400">
              Enter the amount you deposited to this client
            </p>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 py-2 hover:bg-green-700"
          >
            {loading ? 'Recording...' : 'Record Deposit'}
          </Button>
        </form>
      </div>

      {/* Info Box */}
      <div className="mt-6 rounded-lg border border-blue-500/30 bg-blue-500/10 p-4">
        <h3 className="font-semibold text-blue-400">How it works</h3>
        <ul className="mt-2 space-y-2 text-sm text-blue-300">
          <li>• Select the client you deposited money to</li>
          <li>• Enter the exact amount you deposited</li>
          <li>• The system will mark it as pending until payment is received</li>
          <li>• When the client pays you back, record the payment</li>
        </ul>
      </div>
    </div>
  )
}
