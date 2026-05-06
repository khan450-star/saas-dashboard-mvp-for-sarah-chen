'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import DashboardLayout from '@/components/DashboardLayout'
import Button from '@/components/Button'

interface Subscription {
  id: string
  status: string
  currentPeriodStart: string
  currentPeriodEnd: string
}

export default function BillingPage() {
  const { data: session, status } = useSession()
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isUpgrading, setIsUpgrading] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      redirect('/auth/signin')
    }
    
    if (session) {
      fetchSubscription()
    }
  }, [session, status])

  const fetchSubscription = async () => {
    try {
      const response = await fetch('/api/user/subscription')
      if (response.ok) {
        const data = await response.json()
        setSubscription(data)
      }
    } catch (error) {
      console.error('Failed to fetch subscription:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpgrade = async () => {
    setIsUpgrading(true)
    try {
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })
      
      if (response.ok) {
        const { url } = await response.json()
        window.location.href = url
      } else {
        alert('Failed to create checkout session')
      }
    } catch (error) {
      alert('An error occurred')
    } finally {
      setIsUpgrading(false)
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <DashboardLayout>
        <div>Loading...</div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Billing & Subscription</h1>
        
        <div className="max-w-4xl">
          {/* Current Plan */}
          <div className="bg-white shadow rounded-lg mb-6">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Current Plan
              </h3>
              
              {subscription ? (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Status</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      subscription.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {subscription.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Plan</span>
                    <span className="text-sm font-medium text-gray-900">Pro Plan</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Next billing date</span>
                    <span className="text-sm font-medium text-gray-900">
                      {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-gray-500 mb-4">You don't have an active subscription.</p>
                  <Button onClick={handleUpgrade} disabled={isUpgrading}>
                    {isUpgrading ? 'Loading...' : 'Start Pro Plan'}
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Pricing Plans */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-6">
                Available Plans
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Free Plan */}
                <div className="border rounded-lg p-6">
                  <h4 className="text-lg font-medium text-gray-900 mb-2">Free Plan</h4>
                  <p className="text-3xl font-bold text-gray-900 mb-4">$0<span className="text-base font-normal text-gray-500">/month</span></p>
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    <li>• Basic analytics</li>
                    <li>• Up to 1,000 page views</li>
                    <li>• Email support</li>
                    <li>• Basic reports</li>
                  </ul>
                  <Button variant="outline" disabled className="w-full">
                    Current Plan
                  </Button>
                </div>

                {/* Pro Plan */}
                <div className="border border-primary-500 rounded-lg p-6 relative">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-600 text-white px-3 py-1 text-sm rounded-full">Popular</span>
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 mb-2">Pro Plan</h4>
                  <p className="text-3xl font-bold text-gray-900 mb-4">$29<span className="text-base font-normal text-gray-500">/month</span></p>
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    <li>• Advanced analytics</li>
                    <li>• Unlimited page views</li>
                    <li>• Priority support</li>
                    <li>• Custom reports</li>
                    <li>• API access</li>
                    <li>• Team collaboration</li>
                  </ul>
                  {subscription?.status === 'active' ? (
                    <Button variant="outline" disabled className="w-full">
                      Current Plan
                    </Button>
                  ) : (
                    <Button onClick={handleUpgrade} disabled={isUpgrading} className="w-full">
                      {isUpgrading ? 'Loading...' : 'Upgrade to Pro'}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}