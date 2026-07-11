'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, DollarSign, Phone, CheckCircle, X } from 'lucide-react'
import { useRouter, useParams } from 'next/navigation'

interface ClientDebt {
  id: string
  name: string
  phone: string
  amount: number
  date: string
  status: 'pending' | 'paid'
}

export default function ClientDetail() {
  const router = useRouter()
  const params = useParams()
  const clientId = params.id as string

  const [client, setClient] = useState<ClientDebt | null>(null)
  const [depositAmount, setDepositAmount] = useState('')
  const [showDepositForm, setShowDepositForm] = useState(false)
  const [showMarkPaidForm, setShowMarkPaidForm] = useState(false)
  const [paidAmount, setPaidAmount] = useState('')

  // Load client from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('mpesa-clients')
    if (saved) {
      const clients = JSON.parse(saved)
      const found = clients.find((c: ClientDebt) => c.id === clientId)
      setClient(found)
    }
  }, [clientId])

  // Handle deposit
  const handleDeposit = () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      alert('Enter valid amount')
      return
    }

    const saved = localStorage.getItem('mpesa-clients')
    const clients = JSON.parse(saved || '[]')
    const updated = clients.map((c: ClientDebt) => {
      if (c.id === clientId) {
        return {
          ...c,
          amount: parseFloat(depositAmount),
          date: new Date().toISOString().split('T')[0],
          status: 'pending',
        }
      }
      return c
    })

    localStorage.setItem('mpesa-clients', JSON.stringify(updated))
    setClient(updated.find((c: ClientDebt) => c.id === clientId))
    setDepositAmount('')
    setShowDepositForm(false)
    alert(`Deposit sent! KES ${depositAmount} to ${client?.name}`)
  }

  // Handle mark as paid
  const handleMarkPaid = () => {
    if (!paidAmount || parseFloat(paidAmount) <= 0) {
      alert('Enter valid amount')
      return
    }

    const saved = localStorage.getItem('mpesa-clients')
    const clients = JSON.parse(saved || '[]')
    const updated = clients.map((c: ClientDebt) => {
      if (c.id === clientId) {
        return {
          ...c,
          amount: 0,
          date: '',
          status: 'paid',
        }
      }
      return c
    })

    localStorage.setItem('mpesa-clients', JSON.stringify(updated))
    setClient(updated.find((c: ClientDebt) => c.id === clientId))
    setPaidAmount('')
    setShowMarkPaidForm(false)
    alert(`Payment received! KES ${paidAmount} from ${client?.name}`)
  }

  // Call function
  const handleCall = () => {
    if (client?.phone) {
      window.location.href = `tel:${client.phone}`
    }
  }

  // Open Safaricom Business app
  const handleOpenSafaricomApp = () => {
    const till = '8765432'
    const amount = depositAmount

    // Try Safaricom app deep link (Android & iOS)
    // M-Pesa Safaricom app schemes
    const appSchemes = [
      `safaricom://pay?till=${till}&amount=${amount}`,
      `safaricom://m-pesa?till=${till}&amount=${amount}`,
    ]

    // Try each scheme
    appSchemes.forEach((scheme) => {
      const iframe = document.createElement('iframe')
      iframe.style.display = 'none'
      iframe.src = scheme
      document.body.appendChild(iframe)
      setTimeout(() => document.body.removeChild(iframe), 1000)
    })

    // Show alert with till number and amount
    alert(`Opening Safaricom Business app...\n\nTill Number: ${till}\nAmount: KES ${amount}\n\nIf app doesn't open, enter these details manually in Safaricom Business app.`)
  }

  if (!client) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500">Loading...</p>
      </div>
    )
  }

  const isPending = client.status === 'pending'

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="hover:bg-green-700 p-1 rounded"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">{client.name}</h1>
            <p className="text-green-100 text-sm">{client.phone}</p>
          </div>
        </div>
      </div>

      {/* Status Card */}
      {isPending && (
        <div className="p-4 bg-amber-50 border-b border-amber-200">
          <Card className="bg-amber-100 border-amber-300 p-4">
            <div className="text-center">
              <p className="text-amber-900 text-sm font-semibold mb-1">PENDING PAYMENT</p>
              <p className="text-3xl font-bold text-amber-900">KES {client.amount.toLocaleString()}</p>
              <p className="text-amber-800 text-xs mt-1">Sent on {client.date}</p>
            </div>
          </Card>
        </div>
      )}

      {client.status === 'paid' && (
        <div className="p-4 bg-green-50 border-b border-green-200">
          <Card className="bg-green-100 border-green-300 p-4">
            <div className="text-center flex items-center justify-center gap-2">
              <CheckCircle className="w-6 h-6 text-green-700" />
              <p className="text-green-900 font-semibold">No Pending Debt</p>
            </div>
          </Card>
        </div>
      )}

      {/* Action Buttons */}
      <div className="p-4 space-y-3">
        {/* Deposit Button */}
        {!showDepositForm && !showMarkPaidForm && (
          <>
            {!isPending ? (
              <Button
                onClick={() => setShowDepositForm(true)}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 text-lg"
              >
                <DollarSign className="w-5 h-5 mr-2" />
                Send Deposit
              </Button>
            ) : (
              <>
                <Button
                  onClick={() => setShowMarkPaidForm(true)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 text-lg"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Mark as Paid
                </Button>
                <Button
                  onClick={() => setShowDepositForm(true)}
                  variant="outline"
                  className="w-full font-semibold py-3"
                >
                  <DollarSign className="w-5 h-5 mr-2" />
                  Send Another Deposit
                </Button>
              </>
            )}

            {/* Call Button */}
            <Button
              onClick={handleCall}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 text-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call for Reminder
            </Button>
          </>
        )}

        {/* Deposit Form */}
        {showDepositForm && (
          <div className="bg-white border-2 border-slate-300 rounded-lg p-4 space-y-3">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-slate-900">Send Deposit</h2>
              <button
                onClick={() => setShowDepositForm(false)}
                className="text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Safaricom Till Info */}
            <div className="bg-orange-50 border-2 border-orange-500 rounded-lg p-3 space-y-2">
              <p className="text-xs font-bold text-orange-600">SAFARICOM BUSINESS TILL</p>
              <p className="text-2xl font-bold text-slate-900 text-center">8765432</p>
              <p className="text-xs text-slate-600 text-center">This is where you send the money</p>
            </div>

            {/* Amount Input */}
            <div>
              <label className="text-xs font-semibold text-slate-700 mb-1 block">Amount (KES)</label>
              <input
                type="number"
                placeholder="Enter amount"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                className="w-full p-3 border-2 border-slate-300 rounded text-lg text-slate-900 focus:outline-none focus:border-green-600 font-bold"
              />
            </div>

            {/* Instructions */}
            <div className="bg-blue-100 border-l-4 border-blue-600 p-3 rounded text-sm space-y-1">
              <p className="font-semibold text-blue-900">Steps:</p>
              <ol className="text-blue-800 text-xs space-y-1 ml-4 list-decimal">
                <li>Enter amount above</li>
                <li>Click to open Safaricom app below</li>
                <li>Complete M-Pesa transaction</li>
                <li>Return and click "Confirm Deposit"</li>
              </ol>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                onClick={handleOpenSafaricomApp}
                disabled={!depositAmount || parseFloat(depositAmount) <= 0}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 disabled:bg-slate-400"
              >
                Open Safaricom Business App
              </Button>
              <Button
                onClick={handleDeposit}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3"
              >
                Confirm Deposit Sent
              </Button>
              <Button
                onClick={() => setShowDepositForm(false)}
                variant="outline"
                className="w-full"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Mark Paid Form */}
        {showMarkPaidForm && (
          <div className="bg-white border-2 border-slate-300 rounded-lg p-4 space-y-3">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-slate-900">Mark Payment Received</h2>
              <button
                onClick={() => setShowMarkPaidForm(false)}
                className="text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm text-slate-600 bg-green-50 p-2 rounded">
              <p>Pending amount: KES {client.amount.toLocaleString()}</p>
            </div>
            <input
              type="number"
              placeholder="Amount received (KES)"
              value={paidAmount}
              onChange={(e) => setPaidAmount(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded text-lg text-slate-900 focus:outline-none focus:border-blue-600 font-semibold"
            />
            <Button
              onClick={handleMarkPaid}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
            >
              Confirm Payment
            </Button>
            <Button
              onClick={() => setShowMarkPaidForm(false)}
              variant="outline"
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
