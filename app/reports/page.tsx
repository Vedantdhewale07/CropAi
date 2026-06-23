"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Leaf,
  Bug,
  BarChart3,
  Download,
  FileText,
  Calendar,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"
import {
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Area,
  AreaChart,
} from "recharts"

interface DiseaseReport {
  id: string
  date: string
  disease: string
  severity: "healthy" | "mild" | "moderate" | "severe"
  confidence: number
  treatment: string
  status: "treated" | "monitoring" | "resolved"
}

interface YieldReport {
  id: string
  date: string
  predictedYield: number
  actualYield?: number
  accuracy?: number
  conditions: string
}

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("disease")

  // Mock data for disease reports
  const diseaseReports: DiseaseReport[] = [
    {
      id: "1",
      date: "2024-01-15",
      disease: "Early Blight",
      severity: "mild",
      confidence: 87,
      treatment: "Copper fungicide applied",
      status: "resolved",
    },
    {
      id: "2",
      date: "2024-02-03",
      disease: "Healthy Leaf",
      severity: "healthy",
      confidence: 94,
      treatment: "No treatment needed",
      status: "resolved",
    },
    {
      id: "3",
      date: "2024-02-20",
      disease: "Bacterial Spot",
      severity: "moderate",
      confidence: 91,
      treatment: "Copper bactericide",
      status: "monitoring",
    },
    {
      id: "4",
      date: "2024-03-10",
      disease: "Leaf Curl Virus",
      severity: "severe",
      confidence: 89,
      treatment: "Plant isolation",
      status: "treated",
    },
    {
      id: "5",
      date: "2024-03-25",
      disease: "Healthy Leaf",
      severity: "healthy",
      confidence: 96,
      treatment: "Preventive care",
      status: "resolved",
    },
  ]

  // Mock data for yield reports
  const yieldReports: YieldReport[] = [
    {
      id: "1",
      date: "2024-01-01",
      predictedYield: 4.2,
      actualYield: 4.1,
      accuracy: 97,
      conditions: "Optimal weather, good soil",
    },
    {
      id: "2",
      date: "2024-02-01",
      predictedYield: 3.8,
      actualYield: 3.9,
      accuracy: 97,
      conditions: "Low rainfall, pH adjusted",
    },
    {
      id: "3",
      date: "2024-03-01",
      predictedYield: 4.5,
      actualYield: 4.3,
      accuracy: 96,
      conditions: "High humidity, nutrient rich",
    },
    {
      id: "4",
      date: "2024-04-01",
      predictedYield: 4.1,
      conditions: "Current prediction",
    },
  ]

  // Timeline data for disease trends
  const diseaseTimelineData = [
    { month: "Jan", healthy: 85, mild: 10, moderate: 4, severe: 1 },
    { month: "Feb", healthy: 78, mild: 15, moderate: 5, severe: 2 },
    { month: "Mar", healthy: 82, mild: 12, moderate: 4, severe: 2 },
    { month: "Apr", healthy: 88, mild: 8, moderate: 3, severe: 1 },
    { month: "May", healthy: 90, mild: 7, moderate: 2, severe: 1 },
    { month: "Jun", healthy: 85, mild: 10, moderate: 4, severe: 1 },
  ]

  // Timeline data for yield trends
  const yieldTimelineData = [
    { month: "Jan", predicted: 4.2, actual: 4.1, optimal: 4.5 },
    { month: "Feb", predicted: 3.8, actual: 3.9, optimal: 4.5 },
    { month: "Mar", predicted: 4.5, actual: 4.3, optimal: 4.5 },
    { month: "Apr", predicted: 4.1, actual: null, optimal: 4.5 },
    { month: "May", predicted: 4.3, actual: null, optimal: 4.5 },
    { month: "Jun", predicted: 4.6, actual: null, optimal: 4.5 },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "healthy":
        return "bg-green-500"
      case "mild":
        return "bg-yellow-500"
      case "moderate":
        return "bg-orange-500"
      case "severe":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "resolved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "monitoring":
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />
      case "treated":
        return <AlertTriangle className="h-4 w-4 text-blue-600" />
      default:
        return null
    }
  }

  const downloadReport = (type: "pdf" | "csv", reportType: "disease" | "yield") => {
    // Mock download functionality
    const filename = `${reportType}-report-${new Date().toISOString().split("T")[0]}.${type}`
    console.log(`Downloading ${filename}`)
    // In a real app, this would trigger actual file download
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glassmorphic border-b border-green-200/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-5 w-5 text-green-600" />
              <Leaf className="h-8 w-8 text-green-600 animate-wave" />
              <span className="text-2xl font-bold text-green-800">CropAI</span>
            </Link>
            <h1 className="text-xl font-semibold text-green-800">Reports Dashboard</h1>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Analytics & Reports</h2>
            <p className="text-green-600 max-w-2xl mx-auto text-pretty">
              Track your crop health history and yield trends with comprehensive analytics
            </p>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-white/50 border border-green-200">
              <TabsTrigger
                value="disease"
                className="flex items-center space-x-2 data-[state=active]:bg-green-600 data-[state=active]:text-white"
              >
                <Bug className="h-4 w-4" />
                <span>Disease Reports</span>
              </TabsTrigger>
              <TabsTrigger
                value="yield"
                className="flex items-center space-x-2 data-[state=active]:bg-green-600 data-[state=active]:text-white"
              >
                <BarChart3 className="h-4 w-4" />
                <span>Yield Reports</span>
              </TabsTrigger>
            </TabsList>

            {/* Disease Reports Tab */}
            <TabsContent value="disease" className="space-y-8">
              {/* Disease Timeline Chart */}
              <Card className="glassmorphic border-green-200/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2 text-green-800">
                      <Bug className="h-6 w-6 text-red-500" />
                      <span>Disease Detection Timeline</span>
                    </CardTitle>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => downloadReport("pdf", "disease")}
                        size="sm"
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        PDF
                      </Button>
                      <Button
                        onClick={() => downloadReport("csv", "disease")}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        CSV
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={diseaseTimelineData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="month" stroke="#374151" />
                        <YAxis stroke="#374151" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(255, 255, 255, 0.95)",
                            border: "1px solid #d1d5db",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="healthy"
                          stackId="1"
                          stroke="#16a34a"
                          fill="#16a34a"
                          fillOpacity={0.6}
                          name="Healthy"
                        />
                        <Area
                          type="monotone"
                          dataKey="mild"
                          stackId="1"
                          stroke="#eab308"
                          fill="#eab308"
                          fillOpacity={0.6}
                          name="Mild"
                        />
                        <Area
                          type="monotone"
                          dataKey="moderate"
                          stackId="1"
                          stroke="#f97316"
                          fill="#f97316"
                          fillOpacity={0.6}
                          name="Moderate"
                        />
                        <Area
                          type="monotone"
                          dataKey="severe"
                          stackId="1"
                          stroke="#dc2626"
                          fill="#dc2626"
                          fillOpacity={0.6}
                          name="Severe"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Disease Reports Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {diseaseReports.map((report) => (
                  <Card
                    key={report.id}
                    className="glassmorphic border-green-200/50 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Badge className={`${getSeverityColor(report.severity)} text-white`}>
                          {report.severity.toUpperCase()}
                        </Badge>
                        {getStatusIcon(report.status)}
                      </div>

                      <h3 className="text-lg font-semibold text-green-800 mb-2">{report.disease}</h3>

                      <div className="space-y-2 text-sm text-green-600">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(report.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-4 w-4" />
                          <span>{report.confidence}% Confidence</span>
                        </div>
                      </div>

                      <div className="mt-4 p-3 bg-green-50/50 rounded-lg">
                        <p className="text-sm text-green-700">
                          <strong>Treatment:</strong> {report.treatment}
                        </p>
                      </div>

                      <div className="mt-4">
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            report.status === "resolved"
                              ? "border-green-600 text-green-700"
                              : report.status === "monitoring"
                                ? "border-yellow-600 text-yellow-700"
                                : "border-blue-600 text-blue-700"
                          }`}
                        >
                          {report.status.toUpperCase()}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Yield Reports Tab */}
            <TabsContent value="yield" className="space-y-8">
              {/* Yield Timeline Chart */}
              <Card className="glassmorphic border-green-200/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2 text-green-800">
                      <BarChart3 className="h-6 w-6 text-green-600" />
                      <span>Yield Prediction vs Actual Timeline</span>
                    </CardTitle>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => downloadReport("pdf", "yield")}
                        size="sm"
                        className="bg-red-600 hover:bg-red-700 text-white"
                      >
                        <FileText className="mr-2 h-4 w-4" />
                        PDF
                      </Button>
                      <Button
                        onClick={() => downloadReport("csv", "yield")}
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        <Download className="mr-2 h-4 w-4" />
                        CSV
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={yieldTimelineData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="month" stroke="#374151" />
                        <YAxis stroke="#374151" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(255, 255, 255, 0.95)",
                            border: "1px solid #d1d5db",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="predicted"
                          stroke="#16a34a"
                          strokeWidth={3}
                          dot={{ fill: "#16a34a", strokeWidth: 2, r: 6 }}
                          name="Predicted Yield"
                        />
                        <Line
                          type="monotone"
                          dataKey="actual"
                          stroke="#2563eb"
                          strokeWidth={3}
                          dot={{ fill: "#2563eb", strokeWidth: 2, r: 6 }}
                          name="Actual Yield"
                          connectNulls={false}
                        />
                        <Line
                          type="monotone"
                          dataKey="optimal"
                          stroke="#84cc16"
                          strokeWidth={2}
                          strokeDasharray="5 5"
                          dot={{ fill: "#84cc16", strokeWidth: 2, r: 4 }}
                          name="Optimal Yield"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Yield Reports Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {yieldReports.map((report) => (
                  <Card
                    key={report.id}
                    className="glassmorphic border-green-200/50 hover:shadow-xl transition-all duration-300 group cursor-pointer"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <Badge className="bg-green-600 text-white">
                          {report.actualYield ? "COMPLETED" : "PREDICTED"}
                        </Badge>
                        {report.accuracy && (
                          <div className="flex items-center space-x-1">
                            {report.accuracy >= 95 ? (
                              <TrendingUp className="h-4 w-4 text-green-600" />
                            ) : (
                              <TrendingDown className="h-4 w-4 text-yellow-600" />
                            )}
                            <span className="text-sm font-semibold text-green-800">{report.accuracy}%</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-green-600">Predicted:</span>
                          <span className="text-lg font-bold text-green-800">{report.predictedYield} t/ha</span>
                        </div>

                        {report.actualYield && (
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-green-600">Actual:</span>
                            <span className="text-lg font-bold text-blue-800">{report.actualYield} t/ha</span>
                          </div>
                        )}

                        <div className="flex items-center space-x-2 text-sm text-green-600">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(report.date).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="mt-4 p-3 bg-green-50/50 rounded-lg">
                        <p className="text-sm text-green-700">
                          <strong>Conditions:</strong> {report.conditions}
                        </p>
                      </div>

                      {report.accuracy && (
                        <div className="mt-4">
                          <div className="flex justify-between text-xs text-green-600 mb-1">
                            <span>Prediction Accuracy</span>
                            <span>{report.accuracy}%</span>
                          </div>
                          <div className="w-full bg-green-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-green-600 to-lime-600 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${report.accuracy}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Summary Stats */}
          <Card className="glassmorphic border-green-200/50 mt-8">
            <CardHeader>
              <CardTitle className="text-green-800">Summary Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-800">87%</div>
                  <div className="text-green-600">Healthy Crops</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-800">96%</div>
                  <div className="text-green-600">Prediction Accuracy</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-800">4.2</div>
                  <div className="text-green-600">Avg Yield (t/ha)</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-800">15</div>
                  <div className="text-green-600">Total Reports</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
