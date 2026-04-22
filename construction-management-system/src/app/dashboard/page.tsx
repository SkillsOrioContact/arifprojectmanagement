import { AppLayout } from '@/components/layout/app-layout';
import { Card, StatCard } from '@/components/ui/card';
import { Table } from '@/components/ui/table';
import { StatusBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

// Mock data for demonstration
const recentProjects = [
  { id: 1, name: 'Downtown Office Complex', code: 'PROJ-2024-001', status: 'IN_PROGRESS', progress: 65, budget: 2500000 },
  { id: 2, name: 'River Bridge Renovation', code: 'PROJ-2024-002', status: 'PLANNING', progress: 15, budget: 1800000 },
  { id: 3, name: 'Residential Tower A', code: 'PROJ-2024-003', status: 'APPROVED', progress: 0, budget: 4200000 },
  { id: 4, name: 'Highway Extension Phase 2', code: 'PROJ-2024-004', status: 'ON_HOLD', progress: 45, budget: 3100000 },
];

const upcomingTasks = [
  { id: 1, title: 'Foundation inspection', project: 'Downtown Office Complex', dueDate: '2024-05-15', priority: 'HIGH' },
  { id: 2, title: 'Submit permit application', project: 'River Bridge Renovation', dueDate: '2024-05-18', priority: 'CRITICAL' },
  { id: 3, title: 'Equipment maintenance', project: 'Residential Tower A', dueDate: '2024-05-20', priority: 'MEDIUM' },
  { id: 4, title: 'Client meeting', project: 'Highway Extension Phase 2', dueDate: '2024-05-22', priority: 'LOW' },
];

export default function DashboardPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">Overview of your construction projects and resources</p>
          </div>
          <Button leftIcon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          }>
            New Project
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Total Projects" 
            value="24" 
            change="+3 this month"
            trend="positive"
            icon={
              <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5M12 6.75h1.5M15 6.75h1.5M9 11.25h1.5M12 11.25h1.5M15 11.25h1.5M9 15.75h1.5M12 15.75h1.5M15 15.75h1.5M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
              </svg>
            }
          />
          <StatCard 
            title="Active Workers" 
            value="156" 
            change="+12 this week"
            trend="positive"
            icon={
              <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
              </svg>
            }
          />
          <StatCard 
            title="Equipment in Use" 
            value="42" 
            change="8 under maintenance"
            trend="neutral"
            icon={
              <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
              </svg>
            }
          />
          <StatCard 
            title="Budget Utilization" 
            value="72%" 
            change="$8.4M of $11.6M"
            trend="neutral"
            icon={
              <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            }
          />
        </div>

        {/* Recent Projects Table */}
        <Card title="Recent Projects" description="Track the status of your latest construction projects">
          <Table
            columns={[
              { header: 'Project Name', accessor: 'name' },
              { header: 'Code', accessor: 'code' },
              { 
                header: 'Status', 
                render: (row: any) => <StatusBadge status={row.status} />
              },
              { 
                header: 'Progress', 
                render: (row: any) => (
                  <div className="flex items-center">
                    <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                      <div 
                        className="bg-orange-500 h-2 rounded-full" 
                        style={{ width: `${row.progress}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600">{row.progress}%</span>
                  </div>
                )
              },
              { 
                header: 'Budget', 
                render: (row: any) => `$${(row.budget / 1000000).toFixed(1)}M`
              },
            ]}
            data={recentProjects}
            onRowClick={(row) => console.log('Clicked:', row)}
          />
        </Card>

        {/* Upcoming Tasks */}
        <Card title="Upcoming Tasks" description="Priority tasks that need your attention">
          <Table
            columns={[
              { header: 'Task', accessor: 'title' },
              { header: 'Project', accessor: 'project' },
              { 
                header: 'Due Date', 
                render: (row: any) => new Date(row.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
              },
              { 
                header: 'Priority', 
                render: (row: any) => <StatusBadge status={row.priority} />
              },
            ]}
            data={upcomingTasks}
          />
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Create Project</h3>
                <p className="text-sm text-gray-500">Start a new construction project</p>
              </div>
            </div>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM3 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 019.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Add Worker</h3>
                <p className="text-sm text-gray-500">Register a new team member</p>
              </div>
            </div>
          </Card>
          
          <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Log Equipment</h3>
                <p className="text-sm text-gray-500">Add equipment to inventory</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
