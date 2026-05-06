import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import DashboardLayout from '@/components/DashboardLayout'
import MetricWidget from '@/components/MetricWidget'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  
  if (!session) {
    redirect('/auth/signin')
  }

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-8">
          Welcome back, {session.user?.name || 'User'}!
        </h1>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <MetricWidget 
            title="Total Revenue" 
            value="$24,500" 
            change="+12% from last month" 
            changeType="positive" 
          />
          <MetricWidget 
            title="Active Users" 
            value="1,234" 
            change="+5% from last month" 
            changeType="positive" 
          />
          <MetricWidget 
            title="Conversion Rate" 
            value="3.2%" 
            change="-2% from last month" 
            changeType="negative" 
          />
          <MetricWidget 
            title="Avg. Session Duration" 
            value="4m 32s" 
            change="+8% from last month" 
            changeType="positive" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {[
                'New user signed up',
                'Subscription upgraded',
                'Payment processed',
                'Report generated',
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <span className="text-gray-700">{activity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-md border border-gray-200 hover:bg-gray-50">
                Generate Monthly Report
              </button>
              <button className="w-full text-left p-3 rounded-md border border-gray-200 hover:bg-gray-50">
                Export User Data
              </button>
              <button className="w-full text-left p-3 rounded-md border border-gray-200 hover:bg-gray-50">
                Schedule Team Meeting
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}