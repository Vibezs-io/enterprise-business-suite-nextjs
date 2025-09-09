'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ChartBarIcon, 
  UserGroupIcon, 
  CurrencyDollarIcon,
  ClipboardDocumentListIcon,
  BellIcon,
  ShoppingCartIcon,
  Cog6ToothIcon,
  DocumentTextIcon,
  ChatBubbleLeftRightIcon,
  BuildingOfficeIcon,
  AcademicCapIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

export default function HomePage() {
  const [hoveredModule, setHoveredModule] = useState<string | null>(null)

  const modules = [
    {
      id: 'financial',
      name: 'Financial Management',
      description: 'Advanced double-entry bookkeeping, multi-jurisdiction tax calculation, professional invoicing',
      icon: CurrencyDollarIcon,
      href: '/financial',
      color: 'from-green-400 to-green-600'
    },
    {
      id: 'projects',
      name: 'Project Management',
      description: 'Intelligent task dependencies, real-time critical path analysis, interactive Gantt charts',
      icon: ClipboardDocumentListIcon,
      href: '/projects',
      color: 'from-blue-400 to-blue-600'
    },
    {
      id: 'crm',
      name: 'CRM & Sales',
      description: 'AI-powered lead scoring, advanced conversion tracking, dynamic sales pipeline',
      icon: UserGroupIcon,
      href: '/crm',
      color: 'from-purple-400 to-purple-600'
    },
    {
      id: 'hr',
      name: 'Human Resources',
      description: 'Complete employee lifecycle, payroll processing, performance reviews',
      icon: AcademicCapIcon,
      href: '/hr',
      color: 'from-orange-400 to-orange-600'
    },
    {
      id: 'marketing',
      name: 'Marketing Automation',
      description: 'Multi-channel campaigns, lead nurturing, marketing analytics with ROI tracking',
      icon: BellIcon,
      href: '/marketing',
      color: 'from-pink-400 to-pink-600'
    },
    {
      id: 'support',
      name: 'Customer Support',
      description: 'Omnichannel support, knowledge base, customer satisfaction tracking',
      icon: ChatBubbleLeftRightIcon,
      href: '/support',
      color: 'from-indigo-400 to-indigo-600'
    },
    {
      id: 'inventory',
      name: 'Inventory Management',
      description: 'Real-time inventory tracking, automated purchase orders, supplier management',
      icon: BuildingOfficeIcon,
      href: '/inventory',
      color: 'from-teal-400 to-teal-600'
    },
    {
      id: 'documents',
      name: 'Document Management',
      description: 'Version control, collaboration tools, document workflows, access control',
      icon: DocumentTextIcon,
      href: '/documents',
      color: 'from-cyan-400 to-cyan-600'
    },
    {
      id: 'analytics',
      name: 'Business Intelligence',
      description: 'Interactive dashboards, custom reports, predictive analytics with ML',
      icon: ChartBarIcon,
      href: '/analytics',
      color: 'from-yellow-400 to-yellow-600'
    },
    {
      id: 'ecommerce',
      name: 'E-commerce Platform',
      description: 'Product catalog, order management, payment processing, customer reviews',
      icon: ShoppingCartIcon,
      href: '/ecommerce',
      color: 'from-red-400 to-red-600'
    },
    {
      id: 'workflows',
      name: 'Workflow Automation',
      description: 'Business process designer, approval processes, task automation',
      icon: Cog6ToothIcon,
      href: '/workflows',
      color: 'from-gray-400 to-gray-600'
    },
    {
      id: 'security',
      name: 'Security & Compliance',
      description: 'Enterprise-grade security, audit trails, compliance management',
      icon: ShieldCheckIcon,
      href: '/security',
      color: 'from-emerald-400 to-emerald-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="relative z-10 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              🚀 Ultimate Enterprise Suite v4.0
            </h1>
            <p className="text-xl text-blue-200 mb-2">
              The Definitive Zoho One Killer
            </p>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Complete enterprise business management platform with 15+ integrated modules, 
              AI-powered features, and enterprise-grade architecture.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Quick Access Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center gap-4 mb-12"
          >
            <Link 
              href="/auth/login"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/dashboard/admin"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Admin Dashboard
            </Link>
            <Link 
              href="/demo"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Live Demo
            </Link>
          </motion.div>

          {/* Enterprise Modules Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {modules.map((module, index) => {
              const Icon = module.icon
              return (
                <motion.div
                  key={module.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  onHoverStart={() => setHoveredModule(module.id)}
                  onHoverEnd={() => setHoveredModule(null)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link href={module.href}>
                    <div className="relative h-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:bg-white/20">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${module.color} flex items-center justify-center mb-4`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {module.name}
                      </h3>
                      
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {module.description}
                      </p>
                      
                      {hoveredModule === module.id && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-xl"
                        />
                      )}
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Features Highlight */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              Why Choose Ultimate Enterprise Suite?
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-3">🧠 AI-Powered Intelligence</h3>
                <p className="text-gray-300">
                  AI throughout every module - from lead scoring to financial forecasting to resource optimization.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-3">🏗️ Modern Architecture</h3>
                <p className="text-gray-300">
                  Multi-tenant, real-time collaboration, Progressive Web App, and enterprise-grade security.
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-3">💰 Cost-Effective</h3>
                <p className="text-gray-300">
                  Replace multiple expensive tools with one unified platform. Reduce licensing costs by 60-80%.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>
    </div>
  )
}
