'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, Phone, Copy, CheckCircle } from 'lucide-react'

export default function DepositPage() {
  const [amount, setAmount] = useState('')
  const [clientPhone, setClientPhone] = useState('')
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Safaricom Business Account Details
  const safaricomBusiness = {
    name: 'Safaricom Business M-Pesa',
    till: '8765432',
    paybill: '600900',
    accountNumber: 'DEPOSIT-AGENT-001',
    phone: '+254700123456',
  }

  const handleCopyTill = async () => {
    await navigator.clipboard.writeText(safaricomBusiness.till)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleOpenSafaricom = () => {
    // Deep link to Safaricom Business app
    const deepLink = `safaricom://business/send?amount=${amount}&phone=${clientPhone}`
    window.location.href = deepLink

    // Fallback to web if deep link fails
    setTimeout(() => {
      window.location.href = `https://www.safaricom.co.ke/personal/m-pesa`
    }, 1000)
  }

  const handleSubmitDeposit = () => {
    if (!amount || !clientPhone) {
      alert('Please enter amount and client phone number')
      return
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-slate-700 bg-slate-800">
          <CardHeader className="text-center">
            <CheckCircle className="w-16 h-16 mx-auto text-green-500 mb-4" />
            <CardTitle className="text-white">Deposit Instructions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-slate-300 text-sm mb-4">
                You are about to send KES {amount} to client: {clientPhone}
              </p>
            </div>

            <div className="space-y-4 bg-slate-700 p-4 rounded-lg">
              <div>
                <p className="text-slate-400 text-xs uppercase font-semibold mb-2">Send Via</p>
                <div className="space-y-2">
                  <div className="bg-slate-600 p-3 rounded text-white text-sm">
                    <p className="font-semibold">{safaricomBusiness.name}</p>
                    <p className="text-xs text-slate-300">Till: {safaricomBusiness.till}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-slate-400 text-xs uppercase font-semibold mb-2">Amount</p>
                <p className="text-white text-lg font-bold">KES {amount}</p>
              </div>

              <div>
                <p className="text-slate-400 text-xs uppercase font-semibold mb-2">To Client</p>
                <p className="text-white text-lg font-bold">{clientPhone}</p>
              </div>
            </div>

            <div className="bg-blue-900/30 border border-blue-600/50 p-3 rounded text-blue-200 text-sm">
              <p>The Safaricom Business app will open. Complete the M-Pesa transaction there.</p>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleOpenSafaricom}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
              >
                <Phone className="w-4 h-4 mr-2" />
                Open Safaricom Business App
              </Button>
              <Button
                onClick={() => {
                  setSubmitted(false)
                  setAmount('')
                  setClientPhone('')
                }}
                variant="outline"
                className="w-full border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Back
              </Button>
            </div>

            <p className="text-slate-400 text-xs text-center">
              After completing the deposit in Safaricom app, record the transaction details.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-slate-700 bg-slate-800">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-green-500" />
            Deposit Money to Client
          </CardTitle>
          <CardDescription className="text-slate-400">
            Enter amount and client details to initiate deposit
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Safaricom Business Account Info */}
          <div className="bg-slate-700 p-4 rounded-lg space-y-3">
            <p className="text-slate-300 text-xs uppercase font-semibold">Deposit via Safaricom Business</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Till Number:</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-mono text-lg">{safaricomBusiness.till}</span>
                  <button
                    onClick={handleCopyTill}
                    className="p-2 hover:bg-slate-600 rounded transition"
                  >
                    {copied ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Business Phone:</span>
                <span className="text-white font-mono">{safaricomBusiness.phone}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">
                Amount to Deposit (KES)
              </label>
              <Input
                type="number"
                placeholder="e.g., 5000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder-slate-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 text-sm font-medium mb-2">
                Client Phone Number
              </label>
              <Input
                type="tel"
                placeholder="+254712345678 or 0712345678"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder-slate-500"
              />
            </div>
          </div>

          <div className="bg-amber-900/30 border border-amber-600/50 p-3 rounded text-amber-200 text-xs space-y-1">
            <p className="font-semibold">How it works:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Enter amount and client phone</li>
              <li>Your phone opens Safaricom Business app</li>
              <li>Complete M-Pesa transaction</li>
              <li>Return here to confirm payment received</li>
            </ol>
          </div>

          <Button
            onClick={handleSubmitDeposit}
            disabled={!amount || !clientPhone}
            className="w-full bg-green-600 hover:bg-green-700 text-white disabled:bg-slate-600"
          >
            <DollarSign className="w-4 h-4 mr-2" />
            Proceed to Deposit
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
