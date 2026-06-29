'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus, ChevronRight, AlertCircle, X } from 'lucide-react'
import Link from 'next/link'

interface ClientDebt {
  id: string
  name: string
  phone: string
  amount: number
  date: string
  status: 'pending' | 'paid'
}

export default function Home() {
  const [clients, setClients] = useState<ClientDebt[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '' })

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('mpesa-clients')
    if (saved) {
      setClients(JSON.parse(saved))
    } else {
      // Demo clients
      const demoClients: ClientDebt[] = [
        {
          id: '1',
          name: 'James Kipchoge',
          phone: '+254712345678',
          amount: 5000,
          date: '2024-01-15',
          status: 'pending',
        },
        {
          id: '2',
          name: 'Mary Wanjiru',
          phone: '+254798765432',
          amount: 0,
          date: '',
          status: 'paid',
        },
        {
          id: '3',
          name: 'David Mwangi',
          phone: '+254723456789',
          amount: 3500,
          date: '2024-01-18',
          status: 'pending',
        },
      ]
      localStorage.setItem('mpesa-clients', JSON.stringify(demoClients))
      setClients(demoClients)
    }
  }, [])

  // Add new client
  const addClient = () => {
    if (!formData.name || !formData.phone) {
      alert('Enter name and phone')
      return
    }

    const newClient: ClientDebt = {
      id: Date.now().toString(),
      name: formData.name,
      phone: formData.phone,
      amount: 0,
      date: '',
      status: 'paid',
    }

    const updated = [...clients, newClient]
    localStorage.setItem('mpesa-clients', JSON.stringify(updated))
    setClients(updated)
    setFormData({ name: '', phone: '' })
    setShowForm(false)
  }

  // Get pending amount per client
  const getPendingAmount = (clientId: string) => {
    const client = clients.find(c => c.id === clientId)
    return client?.status === 'pending' ? client?.amount || 0 : 0
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 sticky top-0 z-40">
        <h1 className="text-2xl font-bold">My Clients</h1>
        <p className="text-green-100 text-sm">Track deposits & payments</p>
      </div>

      {/* Add Client Form */}
      {showForm && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border-b-2 border-green-600 p-6">
          <div className="max-w-md mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-bold text-slate-900 text-lg">Add New Client</h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-slate-500 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Name Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Client Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g., John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg text-slate-900 text-base placeholder-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 transition font-semibold"
                />
              </div>

              {/* Phone Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="+254712345678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg text-slate-900 text-base placeholder-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-200 transition font-semibold"
                />
              </div>

              {/* Info Text */}
              <p className="text-xs text-slate-600 bg-blue-50 p-3 rounded-lg">
                💡 Enter the client's name and phone number to add them to your contacts
              </p>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  onClick={addClient}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add Client
                </Button>
                <Button
                  onClick={() => {
                    setShowForm(false)
                    setFormData({ name: '', phone: '' })
                  }}
                  variant="outline"
                  className="flex-1 border-2 border-slate-300 text-slate-700 font-semibold py-3 rounded-lg hover:bg-slate-100 transition"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Client Button */}
      {!showForm && (
        <div className="p-4 bg-white border-b">
          <Button
            onClick={() => setShowForm(true)}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Client
          </Button>
        </div>
      )}

      {/* Client List */}
      <div className="p-4 space-y-2">
        {clients.length === 0 ? (
          <Card className="p-8 text-center text-slate-500">
            <p>No clients yet. Add one to get started.</p>
          </Card>
        ) : (
          clients.map((client) => {
            const pending = getPendingAmount(client.id)
            return (
              <Link key={client.id} href={`/client/${client.id}`}>
                <Card className="p-4 hover:shadow-md transition cursor-pointer border-l-4 border-l-green-600 bg-white">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900 text-lg">{client.name}</h3>
                      <p className="text-sm text-slate-600">{client.phone}</p>
                      {pending > 0 && (
                        <div className="flex items-center gap-1 mt-3 text-amber-600 bg-amber-50 p-2 rounded text-sm font-semibold">
                          <AlertCircle className="w-4 h-4" />
                          <span>Pending: KES {pending.toLocaleString()}</span>
                        </div>
                      )}
                      {pending === 0 && (
                        <p className="text-sm text-green-600 mt-3 font-semibold">✓ No pending debt</p>
                      )}
                    </div>
                    <ChevronRight className="w-6 h-6 text-slate-400 flex-shrink-0" />
                  </div>
                </Card>
              </Link>
            )
          })
        )}
      </div>
    </div>
  )
}
