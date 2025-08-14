import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard summary route
  app.get("/api/dashboard/summary", async (req, res) => {
    try {
      const specialists = await storage.getSpecialists();
      const metrics = await storage.getMonthlyMetrics(2025);
      
      // Calculate summary statistics
      const totalRevenue = metrics.reduce((sum, m) => sum + parseFloat(m.revenue || '0'), 0);
      const avgRevenue = totalRevenue / specialists.length;
      
      // Find top specialist by revenue
      const revenueBySpecialist = specialists.map(specialist => {
        const specialistMetrics = metrics.filter(m => m.specialistId === specialist.id);
        const specialistRevenue = specialistMetrics.reduce((sum, m) => sum + parseFloat(m.revenue || '0'), 0);
        return { specialist, revenue: specialistRevenue };
      });
      
      revenueBySpecialist.sort((a, b) => b.revenue - a.revenue);
      const topSpecialist = revenueBySpecialist[0];
      
      // Calculate averages
      const avgAttendanceRate = metrics.reduce((sum, m) => sum + parseFloat(m.attendanceRate || '0'), 0) / metrics.length;
      const totalNewCases = metrics.reduce((sum, m) => sum + (m.newCases || 0), 0);
      const totalConsultations = metrics.reduce((sum, m) => sum + (m.scheduledConsultations || 0), 0);
      
      const summary = {
        totalRevenue: Math.round(totalRevenue),
        avgRevenue: Math.round(avgRevenue),
        topSpecialist: {
          name: topSpecialist?.specialist.name || 'N/A',
          revenue: Math.round(topSpecialist?.revenue || 0)
        },
        avgAttendanceRate: Math.round(avgAttendanceRate * 10) / 10,
        totalNewCases,
        totalConsultations,
        specialistCount: specialists.length,
        monthlyData: {
          revenues: [] as number[],
          cases: [] as number[],
          attendanceRates: [] as number[]
        }
      };

      // Monthly data for charts
      for (let month = 1; month <= 8; month++) {
        const monthMetrics = metrics.filter(m => m.month === month);
        const monthRevenue = monthMetrics.reduce((sum, m) => sum + parseFloat(m.revenue || '0'), 0);
        const monthCases = monthMetrics.reduce((sum, m) => sum + (m.newCases || 0), 0);
        const monthAttendance = monthMetrics.length > 0 ? monthMetrics.reduce((sum, m) => sum + parseFloat(m.attendanceRate || '0'), 0) / monthMetrics.length : 0;
        
        summary.monthlyData.revenues.push(Math.round(monthRevenue));
        summary.monthlyData.cases.push(monthCases);
        summary.monthlyData.attendanceRates.push(Math.round(monthAttendance * 10) / 10);
      }

      res.json(summary);
    } catch (error) {
      console.error('Dashboard summary error:', error);
      res.status(500).json({ error: "Failed to fetch dashboard summary" });
    }
  });

  // Specialist comparison route
  app.get("/api/dashboard/specialist-comparison", async (req, res) => {
    try {
      const specialists = await storage.getSpecialists();
      const metrics = await storage.getMonthlyMetrics(2025);
      
      const comparison = specialists.map(specialist => {
        const specialistMetrics = metrics.filter(m => m.specialistId === specialist.id);
        
        const totalRevenue = specialistMetrics.reduce((sum, m) => sum + parseFloat(m.revenue || '0'), 0);
        const totalCases = specialistMetrics.reduce((sum, m) => sum + (m.newCases || 0), 0);
        const avgAttendance = specialistMetrics.length > 0 ? specialistMetrics.reduce((sum, m) => sum + parseFloat(m.attendanceRate || '0'), 0) / specialistMetrics.length : 0;
        const avgProspectQuality = specialistMetrics.length > 0 ? specialistMetrics.reduce((sum, m) => sum + parseFloat(m.prospectQualityRate || '0'), 0) / specialistMetrics.length : 0;
        const avgSatisfaction = specialistMetrics.length > 0 ? specialistMetrics.reduce((sum, m) => sum + parseFloat(m.clientSatisfactionScore || '0'), 0) / specialistMetrics.length : 0;
        
        return {
          specialist,
          metrics: {
            totalRevenue: Math.round(totalRevenue),
            totalCases,
            avgAttendance: Math.round(avgAttendance * 10) / 10,
            avgProspectQuality: Math.round(avgProspectQuality * 10) / 10,
            avgSatisfaction: Math.round(avgSatisfaction * 10) / 10,
            monthlyData: specialistMetrics.sort((a, b) => a.month - b.month).map(m => ({
              month: m.month,
              revenue: parseFloat(m.revenue || '0'),
              cases: m.newCases || 0,
              attendance: parseFloat(m.attendanceRate || '0')
            }))
          }
        };
      });
      
      // Sort by total revenue
      comparison.sort((a, b) => b.metrics.totalRevenue - a.metrics.totalRevenue);
      
      res.json(comparison);
    } catch (error) {
      console.error('Specialist comparison error:', error);
      res.status(500).json({ error: "Failed to fetch specialist comparison" });
    }
  });

  // Specialists route
  app.get("/api/specialists", async (req, res) => {
    try {
      const specialists = await storage.getSpecialists();
      res.json(specialists);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch specialists" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
