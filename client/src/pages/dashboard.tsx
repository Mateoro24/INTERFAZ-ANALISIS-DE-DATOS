import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { FilterControls } from "@/components/dashboard/filter-controls";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ChartPlaceholder } from "@/components/dashboard/chart-placeholder";
import { SpecialistTable } from "@/components/dashboard/specialist-table";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { CasesChart } from "@/components/dashboard/cases-chart";
import { ProspectQualityChart } from "@/components/dashboard/prospect-quality-chart";
import { TrendAnalysisChart } from "@/components/dashboard/trend-analysis-chart";
import { 
  DollarSign, 
  Crown, 
  BarChart3, 
  Percent, 
  PlusCircle, 
  CalendarCheck,
  TrendingUp,
  BarChart,
  PieChart,
  Loader2
} from "lucide-react";

interface DashboardSummary {
  totalRevenue: number;
  avgRevenue: number;
  topSpecialist: {
    name: string;
    revenue: number;
  };
  avgAttendanceRate: number;
  totalNewCases: number;
  totalConsultations: number;
  specialistCount: number;
  monthlyData: {
    revenues: number[];
    cases: number[];
    attendanceRates: number[];
  };
}

interface Specialist {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  isActive: boolean;
}

interface SpecialistMetrics {
  totalRevenue: number;
  totalCases: number;
  avgAttendance: number;
  avgProspectQuality: number;
  avgSatisfaction: number;
  monthlyData: Array<{
    month: number;
    revenue: number;
    cases: number;
    attendance: number;
  }>;
}

interface SpecialistComparison {
  specialist: Specialist;
  metrics: SpecialistMetrics;
}

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("resumen");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Filter state
  const [selectedSpecialist, setSelectedSpecialist] = useState("todos");
  const [selectedMonths, setSelectedMonths] = useState<number[]>([]);
  const [prospectThreshold, setProspectThreshold] = useState(75);
  
  // Applied filters state
  const [appliedSpecialist, setAppliedSpecialist] = useState("todos");
  const [appliedMonths, setAppliedMonths] = useState<number[]>([]);
  const [appliedProspectThreshold, setAppliedProspectThreshold] = useState(75);

  // Fetch dashboard summary data
  const { data: summary, isLoading: summaryLoading } = useQuery<DashboardSummary>({
    queryKey: ['/api/dashboard/summary'],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  // Fetch specialist comparison data
  const { data: specialists, isLoading: specialistsLoading } = useQuery<SpecialistComparison[]>({
    queryKey: ['/api/dashboard/specialist-comparison'],
    refetchInterval: 30000,
  });

  // Filter specialists based on applied filters
  const getFilteredSpecialists = () => {
    if (!specialists) return [];
    
    return specialists.filter(item => {
      // Filter by specialist
      if (appliedSpecialist !== "todos" && item.specialist.id !== appliedSpecialist) {
        return false;
      }
      
      // Filter by prospect quality threshold
      if (item.metrics.avgProspectQuality < appliedProspectThreshold) {
        return false;
      }
      
      return true;
    });
  };

  const filteredSpecialists = getFilteredSpecialists();

  // Calculate filtered metrics
  const getFilteredMetrics = () => {
    if (!filteredSpecialists.length) {
      return {
        totalRevenue: 0,
        avgRevenue: 0,
        topSpecialist: { name: "N/A", revenue: 0 },
        avgAttendanceRate: 0,
        totalNewCases: 0,
        totalConsultations: 0
      };
    }

    const totalRevenue = filteredSpecialists.reduce((sum, s) => sum + s.metrics.totalRevenue, 0);
    const avgRevenue = totalRevenue / filteredSpecialists.length;
    const avgAttendanceRate = filteredSpecialists.reduce((sum, s) => sum + s.metrics.avgAttendance, 0) / filteredSpecialists.length;
    const totalNewCases = filteredSpecialists.reduce((sum, s) => sum + s.metrics.totalCases, 0);
    
    // Find top specialist from filtered data
    const topSpecialist = filteredSpecialists.reduce((top, current) => 
      current.metrics.totalRevenue > top.metrics.totalRevenue ? current : top
    );

    return {
      totalRevenue,
      avgRevenue,
      topSpecialist: {
        name: topSpecialist.specialist.name,
        revenue: topSpecialist.metrics.totalRevenue
      },
      avgAttendanceRate: Math.round(avgAttendanceRate * 10) / 10,
      totalNewCases,
      totalConsultations: totalNewCases * 2 // Estimación basada en casos
    };
  };

  const filteredMetrics = getFilteredMetrics();

  // Dynamic metric cards based on filtered data
  const metricCards = [
    {
      title: "Total de Ingresos",
      value: `$${filteredMetrics.totalRevenue.toLocaleString('en-US')}`,
      icon: DollarSign,
      change: "+12.5%",
      changeType: "positive" as const,
      colorClass: "bg-green-100 text-green-600",
      changeClass: "bg-green-100 text-green-800"
    },
    {
      title: "Top Especialista",
      value: filteredMetrics.topSpecialist.name,
      subtitle: `$${filteredMetrics.topSpecialist.revenue.toLocaleString('en-US')}`,
      icon: Crown,
      colorClass: "bg-purple-100 text-purple-600"
    },
    {
      title: "Ingreso Promedio",
      value: `$${Math.round(filteredMetrics.avgRevenue).toLocaleString('en-US')}`,
      icon: BarChart3,
      change: "+8.2%",
      changeType: "positive" as const,
      colorClass: "bg-blue-100 text-blue-600",
      changeClass: "bg-blue-100 text-blue-800"
    },
    {
      title: "% Asistencias Promedio",
      value: `${filteredMetrics.avgAttendanceRate}%`,
      icon: Percent,
      change: "+3.1%",
      changeType: "positive" as const,
      colorClass: "bg-yellow-100 text-yellow-600",
      changeClass: "bg-yellow-100 text-yellow-800"
    },
    {
      title: "Nuevos Casos",
      value: filteredMetrics.totalNewCases.toString(),
      icon: PlusCircle,
      change: "+15.7%",
      changeType: "positive" as const,
      colorClass: "bg-indigo-100 text-indigo-600",
      changeClass: "bg-indigo-100 text-indigo-800"
    },
    {
      title: "Consultas Programadas",
      value: filteredMetrics.totalConsultations.toString(),
      icon: CalendarCheck,
      change: "+22.4%",
      changeType: "positive" as const,
      colorClass: "bg-red-100 text-red-600",
      changeClass: "bg-red-100 text-red-800"
    }
  ];

  const chartPlaceholders = [
    {
      title: "Ingresos Mensuales por Especialista",
      type: "line" as const,
      icon: TrendingUp,
      legend: "Línea de tendencia"
    },
    {
      title: "Nuevos Casos por Mes",
      type: "bar" as const,
      icon: BarChart,
      legend: "Casos mensuales"
    },
    {
      title: "Distribución de Prospectos por Calidad",
      type: "pie" as const,
      icon: PieChart,
      legend: "Calidad de prospectos",
      fullWidth: true
    }
  ];

  if (summaryLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[var(--dashboard-bg)]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-[var(--sidebar-primary)]" />
          <p className="text-gray-600">Cargando datos del dashboard...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeSection) {
      case "especialistas":
        return (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Comparativa de Especialistas - Enero a Agosto 2025
              </h2>
              <p className="text-gray-600 mb-6">
                Análisis detallado del rendimiento por especialista basado en ingresos, casos y satisfacción del cliente.
              </p>
              <SpecialistTable specialists={specialists} isLoading={specialistsLoading} />
            </div>
          </div>
        );
      case "casos":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Gestión de Casos</h2>
            <p className="text-gray-600">Módulo de casos en desarrollo...</p>
          </div>
        );
      case "tendencias":
        return (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Análisis de Tendencias</h2>
            <p className="text-gray-600">Análisis de tendencias en desarrollo...</p>
          </div>
        );
      default:
        return (
          <>
            <FilterControls 
            selectedSpecialist={selectedSpecialist}
            selectedMonths={selectedMonths}
            prospectThreshold={prospectThreshold}
            onSpecialistChange={(value) => {
              setSelectedSpecialist(value);
              setAppliedSpecialist(value);
            }}
            onMonthsChange={(value) => {
              setSelectedMonths(value);
              setAppliedMonths(value);
            }}
            onProspectThresholdChange={(value) => {
              setProspectThreshold(value);
              setAppliedProspectThreshold(value);
            }}
          />

            {/* Explanation Card for Prospect Quality Threshold */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <Target className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-blue-900 mb-1">
                    ¿Qué es el Umbral de Buen Prospecto?
                  </h3>
                  <p className="text-sm text-blue-800">
                    Es un filtro que muestra solo especialistas con un {appliedProspectThreshold}% o más de calidad de prospectos. 
                    Este porcentaje indica qué tan efectivo es cada especialista en convertir consultas iniciales en casos reales. 
                    Un umbral más alto filtra solo los especialistas más efectivos en la captación de clientes.
                  </p>
                </div>
              </div>
            </div>

            {/* Filter Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Especialistas Filtrados</p>
                    <p className="text-2xl font-bold text-gray-900">{filteredSpecialists.length}</p>
                  </div>
                  <Users className="h-6 w-6 text-gray-400" />
                </div>
              </div>
              
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Umbral Aplicado</p>
                    <p className="text-2xl font-bold text-blue-600">{appliedProspectThreshold}%</p>
                  </div>
                  <Target className="h-6 w-6 text-blue-400" />
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Meses Analizados</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {appliedMonths.length === 0 ? 'Todos' : appliedMonths.length}
                    </p>
                  </div>
                  <Calendar className="h-6 w-6 text-purple-400" />
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Filtro Especialista</p>
                    <p className="text-lg font-semibold text-green-600">
                      {appliedSpecialist === "todos" ? "Todos" : "Individual"}
                    </p>
                  </div>
                  <Filter className="h-6 w-6 text-green-400" />
                </div>
              </div>
            </div>
            
            {/* Metrics Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {metricCards.map((card, index) => (
                <MetricCard key={index} {...card} />
              ))}
            </div>
            
            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <RevenueChart selectedSpecialist={appliedSpecialist} selectedMonths={appliedMonths} />
              <CasesChart selectedSpecialist={appliedSpecialist} selectedMonths={appliedMonths} />
            </div>

            {/* Additional Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <ProspectQualityChart selectedSpecialist={appliedSpecialist} selectedMonths={appliedMonths} />
              <div className="lg:col-span-2">
                <TrendAnalysisChart selectedSpecialist={appliedSpecialist} selectedMonths={appliedMonths} />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--dashboard-bg)]">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setIsSidebarOpen(true)} />
        
        <div className="flex-1 overflow-auto p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
