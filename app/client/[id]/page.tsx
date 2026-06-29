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
            <input
              type="number"
              placeholder="Amount (KES)"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded text-lg text-slate-900 focus:outline-none focus:border-green-600 font-semibold"
            />
            <div className="text-xs text-slate-600 bg-blue-50 p-2 rounded">
              <p>1. Enter amount</p>
              <p>2. Click Send Deposit</p>
              <p>3. Go to Safaricom Business app</p>
              <p>4. Send to Till: 8765432</p>
            </div>
            <Button
              onClick={handleDeposit}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3"
            >
              Send Deposit
            </Button>
            <Button
              onClick={() => setShowDepositForm(false)}
              variant="outline"
              className="w-full"
            >
              Cancel
            </Button>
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
