import AppLayout from "@/components/AppLayout";
import { StatsCards } from "@/components/dashboard/StatsCards";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { SalesByCategoryChart } from "@/components/dashboard/SalesByCategoryChart";
import { StockDistributionChart } from "@/components/dashboard/StockDistributionChart";
import { TopProductsTable } from "@/components/dashboard/TopProductsTable";
import { RecentMovements } from "@/components/dashboard/RecentMovements";
import { LowStockAlerts } from "@/components/dashboard/LowStockAlerts";

const Index = () => {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Visão geral do sistema em tempo real</p>
        </div>

        <StatsCards />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          <div>
            <StockDistributionChart />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <SalesByCategoryChart />
          </div>
          <div>
            <LowStockAlerts />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TopProductsTable />
          <RecentMovements />
        </div>
      </div>
    </AppLayout>
  );
};

export default Index;
