'use client'

import { useState, useEffect } from 'react'
import { getClients, createClient, deleteClient } from '@/app/actions/clients'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Trash2, Plus, Phone, MapPin, Loader } from 'lucide-react'

interface Client {
  id: number
  name: string
  phoneNumber: string
  idNumber: string | null
  location: string | null
}

export default function ClientsManager({ initialClients }: { initialClients?: Client[] }) {
  const [clients, setClients] = useState<Client[]>(initialClients || [])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    idNumber: '',
    location: '',
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!initialClients) {
      loadClients()
    }
  }, [])

  async function loadClients() {
    try {
      setLoading(true)
      const data = await getClients()
      setClients(data)
    } catch (error) {
      console.error('Failed to load clients:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleAddClient(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)

    try {
      await createClient({
        name: formData.name,
        phoneNumber: formData.phoneNumber,
        idNumber: formData.idNumber || undefined,
        location: formData.location || undefined,
      })

      setFormData({ name: '', phoneNumber: '', idNumber: '', location: '' })
      setShowForm(false)
      await loadClients()
    } catch (error) {
      console.error('Failed to add client:', error)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDeleteClient(clientId: number) {
    if (confirm('Are you sure you want to delete this client?')) {
      try {
        await deleteClient(clientId)
        await loadClients()
      } catch (error) {
        console.error('Failed to delete client:', error)
      }
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <Loader className="w-8 h-8 animate-spin text-blue-400 mx-auto mb-4" />
          <p className="text-slate-300">Loading clients...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Add Client Form */}
      {showForm && (
        <Card className="p-6 border-slate-700 bg-slate-800">
          <h2 className="text-xl font-semibold text-white mb-4">Add New Client</h2>
          <form onSubmit={handleAddClient} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300">Client Name *</Label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div>
                <Label className="text-slate-300">Phone Number *</Label>
                <Input
                  type="tel"
                  placeholder="+254712345678"
                  value={formData.phoneNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, phoneNumber: e.target.value })
                  }
                  required
                  className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div>
                <Label className="text-slate-300">ID Number</Label>
                <Input
                  type="text"
                  placeholder="123456789"
                  value={formData.idNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, idNumber: e.target.value })
                  }
                  className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
              <div>
                <Label className="text-slate-300">Location</Label>
                <Input
                  type="text"
                  placeholder="Nairobi, Kenya"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  className="mt-1 bg-slate-700 border-slate-600 text-white placeholder:text-slate-500"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={submitting}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {submitting ? 'Adding...' : 'Add Client'}
              </Button>
              <Button
                type="button"
                onClick={() => setShowForm(false)}
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Add Client Button */}
      {!showForm && (
        <Button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 gap-2"
        >
          <Plus className="w-4 h-4" />
          Add New Client
        </Button>
      )}

      {/* Clients List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clients.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-slate-400 text-lg">
              No clients yet. Add your first client to get started!
            </p>
          </div>
        ) : (
          clients.map((client) => (
            <Card
              key={client.id}
              className="p-4 border-slate-700 bg-slate-800 hover:bg-slate-750 transition"
            >
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-white text-lg">
                    {client.name}
                  </h3>
                  {client.location && (
                    <p className="text-slate-400 text-sm flex items-center gap-2 mt-1">
                      <MapPin className="w-3 h-3" />
                      {client.location}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <p className="text-slate-300 text-sm flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {client.phoneNumber}
                  </p>
                  {client.idNumber && (
                    <p className="text-slate-400 text-sm">
                      ID: {client.idNumber}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleDeleteClient(client.id)}
                  className="w-full mt-4 px-3 py-2 text-sm bg-red-900/20 text-red-400 rounded hover:bg-red-900/30 transition flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
