'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { createClient, deleteClient, updateClient } from '@/app/actions/clients'
import { Trash2, Edit2, Plus } from 'lucide-react'

interface Client {
  id: number
  name: string
  phoneNumber: string
  idNumber?: string
  location?: string
  createdAt: Date
  updatedAt: Date
}

export default function ClientsList({ initialClients }: { initialClients: Client[] }) {
  const [clients, setClients] = useState<Client[]>(initialClients)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    idNumber: '',
    location: '',
  })

  const handleAddClick = () => {
    setEditingId(null)
    setFormData({ name: '', phoneNumber: '', idNumber: '', location: '' })
    setShowForm(true)
  }

  const handleEditClick = (client: Client) => {
    setEditingId(client.id)
    setFormData({
      name: client.name,
      phoneNumber: client.phoneNumber,
      idNumber: client.idNumber || '',
      location: client.location || '',
    })
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      if (editingId) {
        const updated = await updateClient(editingId, formData)
        setClients(clients.map((c) => (c.id === editingId ? updated : c)))
      } else {
        const newClient = await createClient(formData)
        setClients([newClient, ...clients])
      }
      setShowForm(false)
      setFormData({ name: '', phoneNumber: '', idNumber: '', location: '' })
    } catch (error) {
      alert('Error saving client')
    }
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this client?')) {
      try {
        await deleteClient(id)
        setClients(clients.filter((c) => c.id !== id))
      } catch (error) {
        alert('Error deleting client')
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Loyal Clients</h2>
        <Button
          onClick={handleAddClick}
          className="bg-green-600 hover:bg-green-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Client
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-6">
          <h3 className="mb-4 text-lg font-semibold text-white">
            {editingId ? 'Edit Client' : 'Add New Client'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300">
                Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
                placeholder="Enter client name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={formData.phoneNumber}
                onChange={(e) =>
                  setFormData({ ...formData, phoneNumber: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
                placeholder="0712345678"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300">
                ID Number
              </label>
              <input
                type="text"
                value={formData.idNumber}
                onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
                placeholder="Client ID number"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-700 px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
                placeholder="Client location or area"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                type="submit"
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {editingId ? 'Update' : 'Add'} Client
              </Button>
              <Button
                type="button"
                onClick={() => setShowForm(false)}
                variant="outline"
                className="flex-1 border-slate-600 text-white hover:bg-slate-700"
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {/* Clients Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-700 bg-slate-800/50">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-800">
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">
                Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">
                Phone
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">
                ID Number
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">
                Location
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-slate-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {clients.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                  No clients yet. Add your first client to get started!
                </td>
              </tr>
            ) : (
              clients.map((client) => (
                <tr key={client.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                  <td className="px-6 py-4 font-medium text-white">{client.name}</td>
                  <td className="px-6 py-4 text-slate-300">{client.phoneNumber}</td>
                  <td className="px-6 py-4 text-slate-300">
                    {client.idNumber || '—'}
                  </td>
                  <td className="px-6 py-4 text-slate-300">
                    {client.location || '—'}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleEditClick(client)}
                        className="p-2 text-blue-400 hover:bg-slate-600 rounded transition-colors"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(client.id)}
                        className="p-2 text-red-400 hover:bg-slate-600 rounded transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
