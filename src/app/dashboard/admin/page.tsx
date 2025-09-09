'use client'

import { DashboardLayout } from '@/components/dashboard/DashboardLayout'
import { Card } from '@/components/ui/Card'
import { ChartBarIcon, UserGroupIcon, CurrencyDollarIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline'

export default function AdminDashboard() {
  const stats = [
    { name: 'Total Users', value: '2,847', icon: UserGroupIcon, change: '+12%' },
    { name: 'Revenue', value: '$847,392', icon: CurrencyDollarIcon, change: '+23%' },
    { name: 'Active Projects', value: '127', icon: ClipboardDocumentListIcon, change: '+8%' },
    { name: 'System Health', value: '99.9%', icon: ChartBarIcon, change: '+0.1%' },
  ]

  return (
    <DashboardLayout role="admin" title="Admin Dashboard">
      <div className="space-y-6">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.name} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600">{stat.change} from last month</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Quick Actions */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">System Administration</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50">
              <h3 className="font-medium">User Management</h3>
              <p className="text-sm text-gray-600">Manage users, roles, and permissions</p>
            </button>
            <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50">
              <h3 className="font-medium">System Settings</h3>
              <p className="text-sm text-gray-600">Configure system-wide settings</p>
            </button>
            <button className="p-4 text-left border border-gray-200 rounded-lg hover:bg-gray-50">
              <h3 className="font-medium">Analytics & Reporting</h3>
              <p className="text-sm text-gray-600">View system analytics and reports</p>
            </button>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Recent System Activity</h2>
          <div className="space-y-3">
            {[
              { user: 'John Doe', action: 'Created new project', time: '2 minutes ago' },
              { user: 'Sarah Smith', action: 'Updated financial report', time: '5 minutes ago' },
              { user: 'Mike Johnson', action: 'Completed task review', time: '10 minutes ago' },
              { user: 'Emily Davis', action: 'Added new customer', time: '15 minutes ago' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{activity.user}</p>
                  <p className="text-sm text-gray-600">{activity.action}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
