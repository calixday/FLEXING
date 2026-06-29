'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { createPayment, getDeposits } from '@/app/actions/clients'
import { Check } from 'lucide-react'

interface Deposit {
  id: number
  clientId: number
  amount: string
  depositDate: Date
  status: string
}

export default function PaymentForm() {
  const [deposits, setDeposits] = useState<Deposit[]>([])
  const [formData, setFormData] = useState({
    depositId: '',
    amount: '',
    paymentMethod: 'mpesa',
    notes: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [selectedDeposit, setSelectedDeposit] = useState<Deposit | null>(null)

  useEffect(() => {
    loadDeposits()
  }, [])

  const loadDeposits = async () => {
    try {
      const result = await getDeposits()
      const pendingDeposits = result.filter((d) => d.status === 'pending')
      setDeposits(pendingDeposits as Deposit[])
    } catch (error) {
      console.error('Error loading deposits:', error)
    }
  }

  const handleDepositChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const depositId = e.target.value
    setFormData({ ...formData, depositId })

    const deposit = deposits.find((d) => d.id === parseInt(depositId))
    setSelectedDeposit(deposit || null)
    if (deposit) {
      setFormData((prev) => ({ ...prev, amount: deposit.amount }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await createPayment({
        depositId: parseInt(formData.depositId),
        amount: formData.amount,
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
      })

      setFormData({
        depositId: '',
        amount: '',
        paymentMethod: 'mpesa',
        notes: '',
      })
      setSelectedDeposit(null)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
      
      // Reload deposits
      await loadDeposits()
    } catch (error) {
      alert('Error recording payment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
        <h2 className="mb-6 text-2xl font-bold text-white">Record Payment Received</h2>

        {success && (
          <div className="mb-6 flex items-center gap-3 rounded-lg border border-green-500/50 bg-green-500/10 px-4 py-3 text-green-400">
            <Check className="h-5 w-5" />
            <span>Payment recorded successfully!</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300">
              Pending Deposit *
            </label>
            <select
              required
              value={formData.depositId}
              onChange={handleDepositChange}
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white focus:border-green-500 focus:outline-none"
            >
              <option value="">Choose a pending deposit...</option>
              {deposits.map((deposit) => (
                <option key={deposit.id} value={deposit.id}>
                  Deposit ID {deposit.id} - KES {parseFloat(deposit.amount).toLocaleString('en-KE', { minimumFractionDigits: 2 })} (Pending)
                </option>
              ))}
            </select>
            {deposits.length === 0 && (
              <p className="mt-2 text-sm text-slate-400">
                No pending deposits. All payments have been recorded!
              </p>
            )}
          </div>

          {selectedDeposit && (
            <div className="rounded-lg bg-slate-700/50 p-4">
              <p className="text-sm text-slate-300">
                <span className="font-semibold">Amount to Receive:</span>{' '}
                <span className="text-lg font-bold text-green-400">
                  KES {parseFloat(selectedDeposit.amount).toLocaleString('en-KE', { minimumFractionDigits: 2 })}
                </span>
              </p>
              <p className="mt-2 text-sm text-slate-400">
                This amount will be marked as received once you confirm
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300">
              Payment Amount (KES) *
            </label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
              placeholder="Enter amount received"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300">
              Payment Method *
            </label>
            <select
              value={formData.paymentMethod}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white focus:border-green-500 focus:outline-none"
            >
              <option value="mpesa">M-Pesa</option>
              <option value="cash">Cash</option>
              <option value="bank">Bank Transfer</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300">
              Notes (Optional)
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
              placeholder="Add any notes about this payment..."
              rows={3}
            />
          </div>

          <Button
            type="submit"
            disabled={loading || !formData.depositId}
            className="w-full bg-blue-600 py-2 hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Recording...' : 'Record Payment'}
          </Button>
        </form>
      </div>

      {/* Info Box */}
      <div className="mt-6 rounded-lg border border-purple-500/30 bg-purple-500/10 p-4">
        <h3 className="font-semibold text-purple-400">Payment Recording</h3>
        <ul className="mt-2 space-y-2 text-sm text-purple-300">
          <li>• Select the pending deposit that has been paid</li>
          <li>• Confirm the payment amount received</li>
          <li>• Choose the payment method (M-Pesa, Cash, etc.)</li>
          <li>• Add any notes if needed</li>
          <li>• The deposit will automatically be marked as received</li>
        </ul>
      </div>
    </div>
  )
}
