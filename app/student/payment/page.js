'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useApp } from '@/app/context/AppContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { ArrowLeft, CreditCard, Coins, CheckCircle } from 'lucide-react'

export default function PaymentPage() {
  const router = useRouter()
  const { currentUser, addCredits } = useApp()
  const [paymentMethod, setPaymentMethod] = useState('esewa')
  const [creditPackage, setCreditPackage] = useState('50')
  const [isProcessing, setIsProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'student') {
      router.push('/student/login')
    }
  }, [currentUser, router])

  const packages = [
    { credits: 50, price: 500, label: '50 Credits - NPR 500' },
    { credits: 100, price: 900, label: '100 Credits - NPR 900' },
    { credits: 200, price: 1600, label: '200 Credits - NPR 1,600' },
    { credits: 500, price: 3500, label: '500 Credits - NPR 3,500' }
  ]

  const handlePayment = (e) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      const selectedPackage = packages.find(p => p.credits.toString() === creditPackage)
      if (selectedPackage) {
        addCredits(selectedPackage.credits)
        setSuccess(true)
        setIsProcessing(false)
        
        // Redirect back to dashboard after success
        setTimeout(() => {
          router.push('/student/dashboard')
        }, 2000)
      }
    }, 2000)
  }

  if (!currentUser || currentUser.role !== 'student') {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <Link href="/student/dashboard">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Buy Credits</h1>
            <p className="text-gray-600">Choose a package and payment method</p>
          </div>

          {success ? (
            <Card className="border-green-500">
              <CardContent className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
                <p className="text-gray-600 mb-4">Your credits have been added to your account.</p>
                <div className="flex items-center justify-center gap-2 text-lg">
                  <Coins className="w-6 h-6 text-yellow-600" />
                  <span className="font-semibold">New Balance: {currentUser.credits} credits</span>
                </div>
                <p className="text-sm text-gray-500 mt-4">Redirecting to dashboard...</p>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handlePayment}>
              <div className="space-y-6">
                {/* Current Balance */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Current Balance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-2 text-2xl font-bold">
                      <Coins className="w-8 h-8 text-yellow-600" />
                      <span>{currentUser.credits} Credits</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Package Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle>Select Credit Package</CardTitle>
                    <CardDescription>Choose how many credits you want to purchase</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup value={creditPackage} onValueChange={setCreditPackage}>
                      <div className="space-y-3">
                        {packages.map((pkg) => (
                          <div key={pkg.credits} className="flex items-center space-x-2">
                            <RadioGroupItem value={pkg.credits.toString()} id={`package-${pkg.credits}`} />
                            <Label htmlFor={`package-${pkg.credits}`} className="flex-1 cursor-pointer">
                              <div className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50">
                                <span className="font-medium">{pkg.label}</span>
                                <span className="text-green-600 font-semibold">NPR {pkg.price}</span>
                              </div>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                    <CardDescription>Select your preferred payment gateway</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="esewa" id="esewa" />
                          <Label htmlFor="esewa" className="flex-1 cursor-pointer">
                            <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50">
                              <div className="w-12 h-12 bg-green-100 rounded flex items-center justify-center">
                                <CreditCard className="w-6 h-6 text-green-600" />
                              </div>
                              <div>
                                <p className="font-semibold">eSewa</p>
                                <p className="text-sm text-gray-500">Digital wallet payment</p>
                              </div>
                            </div>
                          </Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="khalti" id="khalti" />
                          <Label htmlFor="khalti" className="flex-1 cursor-pointer">
                            <div className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50">
                              <div className="w-12 h-12 bg-purple-100 rounded flex items-center justify-center">
                                <CreditCard className="w-6 h-6 text-purple-600" />
                              </div>
                              <div>
                                <p className="font-semibold">Khalti</p>
                                <p className="text-sm text-gray-500">Digital wallet payment</p>
                              </div>
                            </div>
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>

                {/* Payment Form (Simulated) */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Details (UI Simulation)</CardTitle>
                    <CardDescription>This is a mock payment form - no real transaction will occur</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Alert>
                      <AlertDescription>
                        This is a UI simulation only. No real payment will be processed.
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number / Email</Label>
                      <Input
                        id="phone"
                        placeholder={paymentMethod === 'esewa' ? 'Your eSewa ID' : 'Your Khalti ID'}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="pin">PIN / Password</Label>
                      <Input
                        id="pin"
                        type="password"
                        placeholder="Enter your PIN"
                        required
                      />
                    </div>

                    <div className="pt-4 border-t">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-semibold">Total Amount:</span>
                        <span className="text-2xl font-bold text-green-600">
                          NPR {packages.find(p => p.credits.toString() === creditPackage)?.price}
                        </span>
                      </div>

                      <Button 
                        type="submit" 
                        className="w-full" 
                        size="lg"
                        disabled={isProcessing}
                      >
                        {isProcessing ? 'Processing Payment...' : 'Complete Payment (Simulation)'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
