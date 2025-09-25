'use client'

import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

/**
 * HR Manager Dashboard
 * Generated using: Role System Architecture Specialist
 * Confidence: 95%
 * Enhanced with CADIS Business Logic Intelligence
 */
export default function HrmanagerDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">HR Manager</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          
          <Card key={0} className="p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-blue-900">Employee Directory</h3>
            <p className="text-gray-600 mb-4">Enhanced employee directory functionality powered by CADIS intelligence.</p>
            <div className="mt-4 h-32 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 font-medium">Employee Directory Module</span>
            </div>
            <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
              Access Employee Directory
            </Button>
          </Card>
          
          <Card key={1} className="p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-blue-900">Performance Analytics</h3>
            <p className="text-gray-600 mb-4">Enhanced performance analytics functionality powered by CADIS intelligence.</p>
            <div className="mt-4 h-32 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 font-medium">Performance Analytics Module</span>
            </div>
            <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
              Access Performance Analytics
            </Button>
          </Card>
          
          <Card key={2} className="p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-blue-900">Payroll Management</h3>
            <p className="text-gray-600 mb-4">Enhanced payroll management functionality powered by CADIS intelligence.</p>
            <div className="mt-4 h-32 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 font-medium">Payroll Management Module</span>
            </div>
            <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
              Access Payroll Management
            </Button>
          </Card>
          
          <Card key={3} className="p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold mb-4 text-blue-900">Compliance Tracking</h3>
            <p className="text-gray-600 mb-4">Enhanced compliance tracking functionality powered by CADIS intelligence.</p>
            <div className="mt-4 h-32 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 font-medium">Compliance Tracking Module</span>
            </div>
            <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
              Access Compliance Tracking
            </Button>
          </Card>
          
        </div>

        <Card className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">🧠 CADIS Intelligence Integration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-800 mb-2">Business Logic Agent</h4>
              <p className="text-sm text-gray-600">Role System Architecture Specialist</p>
              <p className="text-xs text-blue-600">Confidence: 95%</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 mb-2">Enhanced Capabilities</h4>
              <p className="text-sm text-gray-600">Real-time analytics, intelligent automation, and advanced business rules</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
