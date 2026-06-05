import { Package, TrendingUp, Users, DollarSign } from 'lucide-react';

export function Dashboard() {
  const stats = [
    { title: 'Total Revenue', value: '$45,231.89', icon: DollarSign, trend: '+20.1% from last month' },
    { title: 'Active Users', value: '+2350', icon: Users, trend: '+180.1% from last month' },
    { title: 'Products in Stock', value: '12,234', icon: Package, trend: '+19% from last month' },
    { title: 'Active Sales', value: '+573', icon: TrendingUp, trend: '+201 since last hour' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={i} className="p-6 bg-card rounded-xl border border-border shadow-sm">
            <div className="flex flex-row items-center justify-between pb-2">
              <h3 className="tracking-tight text-sm font-medium text-muted-foreground">{stat.title}</h3>
              <stat.icon className="w-4 h-4 text-muted-foreground" />
            </div>
            <div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 p-6 bg-card rounded-xl border border-border shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Overview</h3>
          <div className="h-[300px] flex items-center justify-center text-muted-foreground border-2 border-dashed border-border rounded-lg">
            Chart Placeholder
          </div>
        </div>
        
        <div className="col-span-3 p-6 bg-card rounded-xl border border-border shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Recent Sales</h3>
          <div className="space-y-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium text-sm border border-primary/20">
                  U{i}
                </div>
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">User Name {i}</p>
                  <p className="text-sm text-muted-foreground">user{i}@example.com</p>
                </div>
                <div className="ml-auto font-medium">+$1,{i}99.00</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
