import { DashboardSidebar } from '@/components/shared/DashboardSidebar';
import { KPICard } from '@/components/shared/KPICard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, UserCheck, DollarSign, Calendar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const departmentData = [
  { name: 'Engineering', employees: 45, color: 'hsl(200, 80%, 55%)' },
  { name: 'Marketing', employees: 28, color: 'hsl(10, 80%, 65%)' },
  { name: 'Sales', employees: 35, color: 'hsl(200, 60%, 70%)' },
  { name: 'HR', employees: 12, color: 'hsl(10, 60%, 75%)' },
  { name: 'Finance', employees: 18, color: 'hsl(200, 70%, 60%)' },
];

const attendanceData = [
  { month: 'Jan', present: 95, absent: 5 },
  { month: 'Feb', present: 96, absent: 4 },
  { month: 'Mar', present: 94, absent: 6 },
  { month: 'Apr', present: 97, absent: 3 },
  { month: 'May', present: 95, absent: 5 },
  { month: 'Jun', present: 98, absent: 2 },
];

const employees = [
  { name: 'Sarah Johnson', role: 'Senior Engineer', department: 'Engineering', status: 'Active' },
  { name: 'Michael Chen', role: 'Marketing Manager', department: 'Marketing', status: 'Active' },
  { name: 'Emily Rodriguez', role: 'Sales Lead', department: 'Sales', status: 'Active' },
  { name: 'David Kim', role: 'HR Specialist', department: 'HR', status: 'On Leave' },
  { name: 'Lisa Anderson', role: 'Financial Analyst', department: 'Finance', status: 'Active' },
];

export default function Dashboard13() {
  const { t } = useTranslation();

  return (
    <div className="dashboard-13 min-h-screen bg-background">
      <DashboardSidebar theme="ocean" />
      
      <div className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold">{t('hrManagement')}</h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard
              title="Total Employees"
              value="138"
              change={8.2}
              icon={Users}
              trend="up"
            />
            <KPICard
              title="Active Today"
              value="132"
              change={2.1}
              icon={UserCheck}
              trend="up"
            />
            <KPICard
              title="Avg Salary"
              value="$75.2K"
              change={5.5}
              icon={DollarSign}
              trend="up"
            />
            <KPICard
              title="Open Positions"
              value="12"
              change={-15.3}
              icon={Calendar}
              trend="down"
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Employees by Department</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="employees"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Attendance Rate (%)</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={attendanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="present" fill="hsl(var(--dashboard-13-primary))" />
                    <Bar dataKey="absent" fill="hsl(var(--dashboard-13-secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Employee List */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Employees</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {employees.map((employee, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-coral-400 flex items-center justify-center text-white font-semibold">
                        {employee.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-semibold">{employee.name}</h4>
                        <p className="text-sm text-muted-foreground">{employee.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{employee.department}</p>
                      <span className={`inline-block mt-1 px-2 py-1 rounded-full text-xs ${
                        employee.status === 'Active' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                        {employee.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
