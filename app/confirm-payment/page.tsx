'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { CheckCircle, DollarSign, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export default function ConfirmPaymentPage() {
  const searchParams = useSearchParams()
  const amount = searchParams.get('amount') || '0'
  const clientPhone = searchParams.get('phone') || ''

  const [confirmationCode, setConfirmationCode] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('mpesa')
  const [submitted, setSubmitted] = useState(false)

  const handleConfirmPayment = () => {
    if (!confirmationCode) {
      alert('Please enter the M-Pesa confirmation code')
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
            <CardTitle className="text-white">Deposit Recorded!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3 bg-slate-700 p-4 rounded-lg">
              <div className="flex justify-between">
                <span className="text-slate-400">Amount:</span>
                <span className="text-white font-semibold">KES {amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Client:</span>
                <span className="text-white font-semibold">{clientPhone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Method:</span>
                <span className="text-white font-semibold">M-Pesa</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Confirmation Code:</span>
                <span className="text-white font-mono">{confirmationCode}</span>
              </div>
            </div>

            <div className="bg-green-900/30 border border-green-600/50 p-3 rounded text-green-200 text-sm space-y-1">
              <p className="font-semibold">Deposit recorded successfully!</p>
              <p>The client can now pay you back through M-Pesa.</p>
            </div>

            <Link href="/" className="block">
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                Make Another Deposit
              </Button>
            </Link>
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
            <CheckCircle className="w-6 h-6 text-green-500" />
            Confirm Payment
          </CardTitle>
          <CardDescription className="text-slate-400">
            Enter the M-Pesa confirmation code from your transaction
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Transaction Summary */}
          <div className="bg-slate-700 p-4 rounded-lg space-y-3">
            <h3 className="text-slate-300 text-xs uppercase font-semibold mb-3">Transaction Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Amount Deposited:</span>
                <span className="text-white font-bold text-lg">KES {amount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">To Client:</span>
                <span className="text-white font-mono">{clientPhone}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400 text-sm">Status:</span>
                <span className="text-amber-400 font-semibold">Pending Confirmation</span>
              </div>
            </div>
          </div>

          {/* Confirmation Code Input */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">
              M-Pesa Confirmation Code
            </label>
            <Input
              type="text"
              placeholder="e.g., ABC123XYZ"
              value={confirmationCode}
              onChange={(e) => setConfirmationCode(e.target.value.toUpperCase())}
              className="bg-slate-700 border-slate-600 text-white placeholder-slate-500 font-mono text-lg text-center tracking-widest"
            />
            <p className="text-slate-400 text-xs mt-2">
              Check your phone for the M-Pesa confirmation message. It usually starts with your STK code.
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-blue-900/30 border border-blue-600/50 p-3 rounded text-blue-200 text-sm space-y-1">
            <p className="font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              How to find your code:
            </p>
            <ol className="list-decimal list-inside space-y-1 text-xs ml-2">
              <li>Look for SMS from Safaricom (STK)</li>
              <li>Find the transaction confirmation code</li>
              <li>Copy and paste it above</li>
            </ol>
          </div>

          <Button
            onClick={handleConfirmPayment}
            disabled={!confirmationCode}
            className="w-full bg-green-600 hover:bg-green-700 text-white disabled:bg-slate-600"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Confirm Deposit
          </Button>

          <Link href="/deposit">
            <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
              Back
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
