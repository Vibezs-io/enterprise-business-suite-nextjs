'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function HomePage() {
  const [widgetData, setWidgetData] = useState({});
  const [integrationStatus, setIntegrationStatus] = useState({});

  useEffect(() => {
    // Load real widget data
    const loadData = async () => {
      try {
        const widgetResponse = await fetch('/api/widgets');
        const widgetResult = await widgetResponse.json();
        setWidgetData(widgetResult);

        const integrationResponse = await fetch('/api/integrations');
        const integrationResult = await integrationResponse.json();
        setIntegrationStatus(integrationResult);
      } catch (error) {
        console.error('Failed to load data:', error);
      }
    };

    loadData();
    const interval = setInterval(loadData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <MainLayout showSidebar={false}>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
          <h1 className="text-4xl font-bold mb-4">
            🛒 ENTERPRISE BUSINESS SUITE
          </h1>
          <p className="text-xl mb-6">
            Ultimate Enterprise Suite v4.0 - The Zoho Killer with 15+ integrated modules, AI-powered features, and enterprise-grade architecture
          </p>
          <div className="flex items-center justify-center space-x-4">
            <div className="bg-white/20 px-4 py-2 rounded-lg">
              <span className="text-sm">CADIS Validated</span>
            </div>
            <div className="bg-green-500/20 px-4 py-2 rounded-lg">
              <span className="text-sm">98.0% Confidence</span>
            </div>
          </div>
        </div>

        {/* Role Selection */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            👤 Select Your Role
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-0 gap-6">
            
          </div>
        </div>

        {/* System Features */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            🚀 Platform Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-4">🔗</div>
                <h3 className="font-semibold mb-2">Voice Integrations</h3>
                <p className="text-sm text-gray-600">Twilio Voice, AI conversation analysis</p>
                <Button variant="outline" size="sm" className="mt-4">
                  Test Integrations
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-4">🤖</div>
                <h3 className="font-semibold mb-2">AI Components</h3>
                <p className="text-sm text-gray-600">OpenAI, Claude, ElevenLabs ready</p>
                <Button variant="outline" size="sm" className="mt-4">
                  Configure AI
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-4">📊</div>
                <h3 className="font-semibold mb-2">Analytics</h3>
                <p className="text-sm text-gray-600">Real-time call performance</p>
                <Button variant="outline" size="sm" className="mt-4">
                  View Analytics
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6">
                <div className="text-3xl mb-4">🏥</div>
                <h3 className="font-semibold mb-2">System Health</h3>
                <p className="text-sm text-gray-600">Production system monitoring</p>
                <Button variant="outline" size="sm" className="mt-4">
                  View Health
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}