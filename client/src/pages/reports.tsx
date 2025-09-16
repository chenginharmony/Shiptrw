import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign, TrendingUp, Clock, Star } from "lucide-react";

export default function Reports() {
  const { data: reportData, isLoading } = useQuery({
    queryKey: ["/api/reports/performance"],
    queryFn: () => api.getPerformanceReport(),
  });

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-card rounded-lg p-6">
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
    }).format(amount);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Reports Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2" data-testid="reports-title">
            Reports & Analytics
          </h2>
          <p className="text-muted-foreground">Comprehensive insights into your shipping operations</p>
        </div>
        <div className="flex items-center space-x-4">
          <Select defaultValue="last-30-days">
            <SelectTrigger className="w-40" data-testid="select-date-range">
              <SelectValue placeholder="Date Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-7-days">Last 7 days</SelectItem>
              <SelectItem value="last-30-days">Last 30 days</SelectItem>
              <SelectItem value="last-3-months">Last 3 months</SelectItem>
              <SelectItem value="custom">Custom range</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            className="bg-primary hover:bg-red-700 text-primary-foreground"
            data-testid="button-export-report"
          >
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Total Revenue</p>
                <p className="text-2xl font-bold text-foreground" data-testid="metric-revenue">
                  {reportData ? formatCurrency(reportData.summary.totalRevenue) : '₱0'}
                </p>
                <p className="text-green-600 text-xs mt-1">+18% from last month</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Delivery Success Rate</p>
                <p className="text-2xl font-bold text-foreground" data-testid="metric-success-rate">
                  {reportData ? `${reportData.summary.successRate}%` : '0%'}
                </p>
                <p className="text-green-600 text-xs mt-1">+1.2% from last month</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Average Delivery Time</p>
                <p className="text-2xl font-bold text-foreground" data-testid="metric-delivery-time">
                  {reportData ? `${reportData.summary.avgDeliveryTime} days` : '0 days'}
                </p>
                <p className="text-green-600 text-xs mt-1">-0.3 days improved</p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm font-medium">Customer Satisfaction</p>
                <p className="text-2xl font-bold text-foreground" data-testid="metric-satisfaction">
                  {reportData ? `${reportData.summary.customerSatisfaction}/5` : '0/5'}
                </p>
                <p className="text-green-600 text-xs mt-1">+0.2 from last month</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <Star className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Service Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Performance by Service Type</CardTitle>
          </CardHeader>
          <CardContent>
            {reportData && reportData.performance.length > 0 ? (
              <div className="space-y-4">
                {reportData.performance.map((service, index) => (
                  <div key={service.serviceType} className="border-b pb-4 last:border-b-0" data-testid={`service-performance-${index}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium capitalize">{service.serviceType} Service</span>
                      <span className="text-sm text-muted-foreground">{service.successRate.toFixed(1)}% success</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Orders</p>
                        <p className="font-medium">{service.totalOrders}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Revenue</p>
                        <p className="font-medium">{formatCurrency(service.revenue)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Avg. Time</p>
                        <p className="font-medium">{service.avgDeliveryTime} days</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No performance data available</p>
            )}
          </CardContent>
        </Card>

        {/* Top Routes */}
        <Card>
          <CardHeader>
            <CardTitle>Top Shipping Routes</CardTitle>
          </CardHeader>
          <CardContent>
            {reportData && reportData.topRoutes.length > 0 ? (
              <div className="space-y-4">
                {reportData.topRoutes.map((route, index) => (
                  <div 
                    key={route.route} 
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                    data-testid={`top-route-${index}`}
                  >
                    <div>
                      <p className="font-medium text-foreground">{route.route}</p>
                      <p className="text-sm text-muted-foreground">Popular shipping route</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-foreground">{route.orders}</p>
                      <p className="text-xs text-muted-foreground">orders</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-4">No route data available</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
