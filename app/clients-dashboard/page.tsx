'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, Plus, TrendingUp, CheckCircle, Clock, Phone, Trash2 } from 'lucide-react'
import Link from 'next/link'

interface Client {
  id: string
  name: string
  phone: string
  deposits: Deposit[]
}

interface Deposit {
  id: string
  amount: number
  date: string
  status: 'pending' | 'paid'
  paidAmount?: number
  paidDate?: string
}

export default function ClientsDashboard() {
  const [clients, setClients] = useState<Client[]>([])
  const [showAddClient, setShowAddClient] = useState(false)
  const [newClientName, setNewClientName] = useState('')
  const [newClientPhone, setNewClientPhone] = useState('')
  const [selectedClient, setSelectedClient] = useState<string | null>(null)
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [paidAmount, setPaidAmount] = useState('')

  // Load clients from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('mpesa-clients')
    if (saved) {
      setClients(JSON.parse(saved))
    } else {
      // Demo data
      const demoClients: Client[] = [
        {
          id: '1',
          name: 'James Kipchoge',
          phone: '+254712345678',
          deposits: [
            { id: 'd1', amount: 5000, date: '2024-01-15', status: 'pending' },
            { id: 'd2', amount: 3000, date: '2024-01-10', status: 'paid', paidAmount: 3000, paidDate: '2024-01-12' },
          ],
        },
        {
          id: '2',
          name: 'Mary Wanjiru',
          phone: '+254798765432',
          deposits: [{ id: 'd3', amount: 7500, date: '2024-01-12', status: 'pending' }],
        },
        {
          id: '3',
          name: 'David Mwangi',
          phone: '+254723456789',
          deposits: [
            { id: 'd4', amount: 4000, date: '2024-01-14', status: 'paid', paidAmount: 4000, paidDate: '2024-01-16' },
          ],
        },
      ]
      setClients(demoClients)
      localStorage.setItem('mpesa-clients', JSON.stringify(demoClients))
    }
  }, [])

  // Save clients to localStorage
  const saveClients = (updatedClients: Client[]) => {
    setClients(updatedClients)
    localStorage.setItem('mpesa-clients', JSON.stringify(updatedClients))
  }

  const addClient = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newClientName || !newClientPhone) return

    const newClient: Client = {
      id: Date.now().toString(),
      name: newClientName,
      phone: newClientPhone,
      deposits: [],
    }

    saveClients([...clients, newClient])
    setNewClientName('')
    setNewClientPhone('')
    setShowAddClient(false)
  }

  const deleteClient = (clientId: string) => {
    if (confirm('Delete this client? All deposits will be lost.')) {
      saveClients(clients.filter((c) => c.id !== clientId))
    }
  }

  const markAsPaid = (clientId: string, depositId: string) => {
    const updatedClients = clients.map((client) => {
      if (client.id === clientId) {
        return {
          ...client,
          deposits: client.deposits.map((dep) => {
            if (dep.id === depositId) {
              return {
                ...dep,
                status: 'paid' as const,
                paidAmount: parseFloat(paidAmount) || dep.amount,
                paidDate: new Date().toISOString().split('T')[0],
              }
            }
            return dep
          }),
        }
      }
      return client
    })
    saveClients(updatedClients)
    setShowPaymentForm(false)
    setPaidAmount('')
  }

  const deleteDeposit = (clientId: string, depositId: string) => {
    const updatedClients = clients.map((client) => {
      if (client.id === clientId) {
        return {
          ...client,
          deposits: client.deposits.filter((d) => d.id !== depositId),
        }
      }
      return client
    })
    saveClients(updatedClients)
  }

  const getTotalPending = (deposits: Deposit[]) => {
    return deposits.filter((d) => d.status === 'pending').reduce((sum, d) => sum + d.amount, 0)
  }

  const getTotalPaid = (deposits: Deposit[]) => {
    return deposits.filter((d) => d.status === 'paid').reduce((sum, d) => sum + (d.paidAmount || d.amount), 0)
  }

  const totalStats = {
    pending: clients.reduce((sum, c) => sum + getTotalPending(c.deposits), 0),
    paid: clients.reduce((sum, c) => sum + getTotalPaid(c.deposits), 0),
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <nav className="bg-slate-800/50 backdrop-blur border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-green-600 rounded-lg p-2">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">M-Pesa Agent</h1>
          </div>
          <Link href="/">
            <Button variant="ghost" className="text-slate-300 hover:text-white">
              Back
            </Button>
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="border-slate-700 bg-slate-800/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-yellow-500" />
                Total Pending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-yellow-500">KES {totalStats.pending.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card className="border-slate-700 bg-slate-800/50">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Total Received
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-500">KES {totalStats.paid.toLocaleString()}</p>
            </CardContent>
          </Card>
        </div>

        {/* Add Client */}
        <div className="mb-8">
          {!showAddClient ? (
            <Button onClick={() => setShowAddClient(true)} className="bg-green-600 hover:bg-green-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add New Client
            </Button>
          ) : (
            <Card className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <CardTitle className="text-white">Add New Client</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={addClient} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Client Name</label>
                    <input
                      type="text"
                      value={newClientName}
                      onChange={(e) => setNewClientName(e.target.value)}
                      placeholder="e.g., John Doe"
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={newClientPhone}
                      onChange={(e) => setNewClientPhone(e.target.value)}
                      placeholder="+254712345678"
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="bg-green-600 hover:bg-green-700">
                      Add Client
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowAddClient(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Clients List */}
        <div className="space-y-6">
          {clients.map((client) => (
            <Card key={client.id} className="border-slate-700 bg-slate-800/50">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-white text-xl">{client.name}</CardTitle>
                    <CardDescription className="text-slate-400 flex items-center gap-1 mt-2">
                      <Phone className="w-4 h-4" />
                      {client.phone}
                    </CardDescription>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteClient(client.id)}
                    className="text-red-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Client Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-700/50 rounded p-3">
                    <p className="text-sm text-slate-400">Pending</p>
                    <p className="text-lg font-bold text-yellow-500">{getTotalPending(client.deposits)}</p>
                  </div>
                  <div className="bg-slate-700/50 rounded p-3">
                    <p className="text-sm text-slate-400">Received</p>
                    <p className="text-lg font-bold text-green-500">{getTotalPaid(client.deposits)}</p>
                  </div>
                </div>

                {/* Deposits */}
                {client.deposits.length > 0 ? (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-white text-sm">Transactions</h4>
                    {client.deposits.map((deposit) => (
                      <div key={deposit.id} className="flex items-center justify-between bg-slate-700/30 p-3 rounded">
                        <div className="flex items-center gap-3 flex-1">
                          <div
                            className={`rounded-full p-2 ${
                              deposit.status === 'pending' ? 'bg-yellow-900/50' : 'bg-green-900/50'
                            }`}
                          >
                            {deposit.status === 'pending' ? (
                              <Clock className="w-4 h-4 text-yellow-500" />
                            ) : (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold text-white">KES {deposit.amount.toLocaleString()}</p>
                            <p className="text-xs text-slate-400">{deposit.date}</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm font-semibold ${deposit.status === 'pending' ? 'text-yellow-500' : 'text-green-500'}`}>
                              {deposit.status === 'pending' ? 'Pending' : `Paid: KES ${(deposit.paidAmount || deposit.amount).toLocaleString()}`}
                            </p>
                            {deposit.status === 'paid' && <p className="text-xs text-slate-400">{deposit.paidDate}</p>}
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          {deposit.status === 'pending' && (
                            <Button
                              size="sm"
                              onClick={() => {
                                setSelectedClient(client.id)
                                setShowPaymentForm(true)
                              }}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              Mark Paid
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => deleteDeposit(client.id, deposit.id)}
                            className="text-red-500 hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-slate-400 text-sm">No deposits yet</p>
                )}

                {/* Deposit Button */}
                <Link href={`/deposit?clientId=${client.id}&clientName=${encodeURIComponent(client.name)}&clientPhone=${client.phone}`}>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Make Deposit for {client.name}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {clients.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-4">No clients yet. Add your first client to get started.</p>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentForm && selectedClient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="border-slate-700 bg-slate-800 max-w-md w-full">
            <CardHeader>
              <CardTitle className="text-white">Mark Payment as Received</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Amount Received (KES)</label>
                <input
                  type="number"
                  value={paidAmount}
                  onChange={(e) => setPaidAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-400 focus:outline-none focus:border-green-500"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    const deposits = clients.find((c) => c.id === selectedClient)?.deposits || []
                    const pendingDeposit = deposits.find((d) => d.status === 'pending')
                    if (pendingDeposit) {
                      markAsPaid(selectedClient, pendingDeposit.id)
                    }
                  }}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  Confirm Paid
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowPaymentForm(false)
                    setPaidAmount('')
                  }}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
