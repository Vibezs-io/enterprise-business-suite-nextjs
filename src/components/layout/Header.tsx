import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-gray-900">
            🤖 ENTERPRISE BUSINESS SUITE
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/api/health">
              <Button variant="outline">System Health</Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}