import { AppLayout } from '@/components/layout/app-layout';
import { Card } from '@/components/ui/card';

export default function MaterialsPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Materials</h1>
          <p className="mt-1 text-sm text-gray-500">Manage materials inventory and orders</p>
        </div>
        
        <Card>
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
            <h3 className="mt-2 text-sm font-semibold text-gray-900">Materials module coming soon</h3>
            <p className="mt-1 text-sm text-gray-500">This module is under development as part of Phase 6.</p>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
