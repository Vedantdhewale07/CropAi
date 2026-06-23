"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  ArrowLeft,
  Leaf,
  Cloud,
  Droplets,
  Thermometer,
  Wind,
  Beaker,
  Mountain,
  Loader2,
  TrendingUp,
  BarChart3,
} from "lucide-react"
import Link from "next/link"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"

interface WeatherData {
  temperature: number[]
  rainfall: number
  humidity: boolean
  windSpeed: number
}

interface SoilData {
  ph: number[]
  nutrients: string
  soilType: string
  moisture: number[]
}

interface PredictionResult {
  predictedYield: number
  confidence: number
  factors: {
    weather: number
    soil: number
    nutrients: number
  }
  recommendations: string[]
  chartData: Array<{
    month: string
    predicted: number
    optimal: number
  }>
}

export default function PredictionPage() {
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: [25],
    rainfall: 0,
    humidity: false,
    windSpeed: 0,
  })

  const [soilData, setSoilData] = useState<SoilData>({
    ph: [7],
    nutrients: "",
    soilType: "",
    moisture: [50],
  })

  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [animatedYield, setAnimatedYield] = useState(0)

  const soilTypes = [
    { value: "clay", label: "Clay Soil", icon: "🏔️" },
    { value: "sandy", label: "Sandy Soil", icon: "🏖️" },
    { value: "loamy", label: "Loamy Soil", icon: "🌱" },
    { value: "silty", label: "Silty Soil", icon: "🌾" },
  ]

  const nutrients = [
    { value: "low", label: "Low (NPK < 50)" },
    { value: "medium", label: "Medium (NPK 50-100)" },
    { value: "high", label: "High (NPK > 100)" },
    { value: "optimal", label: "Optimal (Balanced)" },
  ]

  const simulatePrediction = async () => {
    setIsAnalyzing(true)
    setResult(null)
    setAnimatedYield(0)

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Calculate mock prediction based on inputs
    const tempScore = weatherData.temperature[0] >= 20 && weatherData.temperature[0] <= 30 ? 0.9 : 0.6
    const rainfallScore = weatherData.rainfall >= 500 && weatherData.rainfall <= 1500 ? 0.9 : 0.7
    const phScore = soilData.ph[0] >= 6 && soilData.ph[0] <= 7.5 ? 0.9 : 0.6
    const moistureScore = soilData.moisture[0] >= 40 && soilData.moisture[0] <= 70 ? 0.9 : 0.7

    const baseYield = 4.5 // tons per hectare
    const yieldMultiplier = (tempScore + rainfallScore + phScore + moistureScore) / 4
    const predictedYield = Math.round(baseYield * yieldMultiplier * 100) / 100

    const mockResult: PredictionResult = {
      predictedYield,
      confidence: Math.round(yieldMultiplier * 100),
      factors: {
        weather: Math.round(((tempScore + rainfallScore) / 2) * 100),
        soil: Math.round(((phScore + moistureScore) / 2) * 100),
        nutrients: soilData.nutrients === "optimal" ? 95 : soilData.nutrients === "high" ? 85 : 70,
      },
      recommendations: [
        predictedYield > 4 ? "Excellent conditions detected" : "Consider soil amendments",
        weatherData.rainfall < 500 ? "Increase irrigation frequency" : "Maintain current watering",
        soilData.ph[0] < 6 ? "Apply lime to increase pH" : "pH levels are optimal",
        "Monitor for pest activity during growing season",
      ],
      chartData: [
        { month: "Jan", predicted: predictedYield * 0.1, optimal: 0.5 },
        { month: "Feb", predicted: predictedYield * 0.2, optimal: 0.8 },
        { month: "Mar", predicted: predictedYield * 0.4, optimal: 1.2 },
        { month: "Apr", predicted: predictedYield * 0.7, optimal: 2.0 },
        { month: "May", predicted: predictedYield * 0.9, optimal: 3.2 },
        { month: "Jun", predicted: predictedYield, optimal: 4.5 },
      ],
    }

    setResult(mockResult)
    setIsAnalyzing(false)

    // Animate the yield counter
    let current = 0
    const increment = predictedYield / 50
    const timer = setInterval(() => {
      current += increment
      if (current >= predictedYield) {
        current = predictedYield
        clearInterval(timer)
      }
      setAnimatedYield(Math.round(current * 100) / 100)
    }, 50)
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
            <h1 className="text-xl font-semibold text-green-800">Yield Prediction</h1>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-green-800 mb-4">AI-Powered Yield Prediction</h2>
            <p className="text-green-600 max-w-2xl mx-auto text-pretty">
              Input your weather and soil conditions to get accurate yield forecasts and optimization recommendations
            </p>
          </div>

          {/* Input Forms - Split Screen Layout */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {/* Weather Data Form */}
            <Card className="glassmorphic border-green-200/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-800">
                  <Cloud className="h-6 w-6 text-blue-500" />
                  <span>Weather Conditions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Temperature Slider */}
                <div className="space-y-3">
                  <Label className="flex items-center space-x-2 text-green-700">
                    <Thermometer className="h-4 w-4 text-red-500" />
                    <span>Average Temperature: {weatherData.temperature[0]}°C</span>
                  </Label>
                  <Slider
                    value={weatherData.temperature}
                    onValueChange={(value) => setWeatherData({ ...weatherData, temperature: value })}
                    max={45}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-green-600">
                    <span>0°C</span>
                    <span>45°C</span>
                  </div>
                </div>

                {/* Rainfall Input */}
                <div className="space-y-3">
                  <Label className="flex items-center space-x-2 text-green-700">
                    <Droplets className="h-4 w-4 text-blue-500" />
                    <span>Annual Rainfall (mm)</span>
                  </Label>
                  <Input
                    type="number"
                    placeholder="Enter rainfall amount"
                    value={weatherData.rainfall || ""}
                    onChange={(e) => setWeatherData({ ...weatherData, rainfall: Number(e.target.value) })}
                    className="bg-white/80 border-green-200"
                  />
                </div>

                {/* Humidity Toggle */}
                <div className="flex items-center justify-between">
                  <Label className="flex items-center space-x-2 text-green-700">
                    <Cloud className="h-4 w-4 text-gray-500" />
                    <span>High Humidity Region</span>
                  </Label>
                  <Switch
                    checked={weatherData.humidity}
                    onCheckedChange={(checked) => setWeatherData({ ...weatherData, humidity: checked })}
                  />
                </div>

                {/* Wind Speed */}
                <div className="space-y-3">
                  <Label className="flex items-center space-x-2 text-green-700">
                    <Wind className="h-4 w-4 text-gray-500" />
                    <span>Wind Speed (km/h)</span>
                  </Label>
                  <Input
                    type="number"
                    placeholder="Average wind speed"
                    value={weatherData.windSpeed || ""}
                    onChange={(e) => setWeatherData({ ...weatherData, windSpeed: Number(e.target.value) })}
                    className="bg-white/80 border-green-200"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Soil Data Form */}
            <Card className="glassmorphic border-green-200/50">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-green-800">
                  <Mountain className="h-6 w-6 text-amber-600" />
                  <span>Soil Conditions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* pH Slider */}
                <div className="space-y-3">
                  <Label className="flex items-center space-x-2 text-green-700">
                    <Beaker className="h-4 w-4 text-purple-500" />
                    <span>Soil pH Level: {soilData.ph[0]}</span>
                  </Label>
                  <Slider
                    value={soilData.ph}
                    onValueChange={(value) => setSoilData({ ...soilData, ph: value })}
                    max={14}
                    min={0}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-green-600">
                    <span>Acidic (0)</span>
                    <span>Neutral (7)</span>
                    <span>Alkaline (14)</span>
                  </div>
                </div>

                {/* Nutrient Levels */}
                <div className="space-y-3">
                  <Label className="text-green-700">Nutrient Levels (NPK)</Label>
                  <Select
                    value={soilData.nutrients}
                    onValueChange={(value) => setSoilData({ ...soilData, nutrients: value })}
                  >
                    <SelectTrigger className="bg-white/80 border-green-200">
                      <SelectValue placeholder="Select nutrient level" />
                    </SelectTrigger>
                    <SelectContent>
                      {nutrients.map((nutrient) => (
                        <SelectItem key={nutrient.value} value={nutrient.value}>
                          {nutrient.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Soil Type */}
                <div className="space-y-3">
                  <Label className="text-green-700">Soil Type</Label>
                  <Select
                    value={soilData.soilType}
                    onValueChange={(value) => setSoilData({ ...soilData, soilType: value })}
                  >
                    <SelectTrigger className="bg-white/80 border-green-200">
                      <SelectValue placeholder="Select soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      {soilTypes.map((soil) => (
                        <SelectItem key={soil.value} value={soil.value}>
                          <span className="flex items-center space-x-2">
                            <span>{soil.icon}</span>
                            <span>{soil.label}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Moisture Level */}
                <div className="space-y-3">
                  <Label className="flex items-center space-x-2 text-green-700">
                    <Droplets className="h-4 w-4 text-blue-500" />
                    <span>Soil Moisture: {soilData.moisture[0]}%</span>
                  </Label>
                  <Slider
                    value={soilData.moisture}
                    onValueChange={(value) => setSoilData({ ...soilData, moisture: value })}
                    max={100}
                    min={0}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-green-600">
                    <span>Dry (0%)</span>
                    <span>Optimal (50%)</span>
                    <span>Saturated (100%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Predict Button */}
          <div className="text-center mb-8">
            <Button
              onClick={simulatePrediction}
              disabled={isAnalyzing || !soilData.nutrients || !soilData.soilType}
              size="lg"
              className="bg-gradient-to-r from-lime-600 to-emerald-600 hover:from-lime-700 hover:to-emerald-700 text-white px-12 py-4 text-lg animate-glow"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing Conditions...
                </>
              ) : (
                <>
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Predict Yield
                </>
              )}
            </Button>
          </div>

          {/* Results Section */}
          {(isAnalyzing || result) && (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Yield Prediction Card */}
              <Card className="glassmorphic border-green-200/50 lg:col-span-1">
                <CardHeader>
                  <CardTitle className="text-green-800 text-center">Predicted Yield</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  {isAnalyzing ? (
                    <div className="space-y-4">
                      <Loader2 className="h-16 w-16 text-green-600 mx-auto animate-spin" />
                      <p className="text-green-600">Calculating optimal yield...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-6xl font-bold text-green-800">{animatedYield}</div>
                      <div className="text-lg text-green-600">tons per hectare</div>
                      <Badge className="bg-green-600 text-white">{result?.confidence}% Confidence</Badge>

                      {result && (
                        <div className="space-y-2 mt-6">
                          <div className="flex justify-between text-sm">
                            <span className="text-green-700">Weather Impact:</span>
                            <span className="font-semibold text-green-800">{result.factors.weather}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-green-700">Soil Quality:</span>
                            <span className="font-semibold text-green-800">{result.factors.soil}%</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-green-700">Nutrients:</span>
                            <span className="font-semibold text-green-800">{result.factors.nutrients}%</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Chart Visualization */}
              <Card className="glassmorphic border-green-200/50 lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-green-800">
                    <BarChart3 className="h-6 w-6" />
                    <span>Yield Projection Timeline</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isAnalyzing ? (
                    <div className="h-64 flex items-center justify-center">
                      <div className="text-center">
                        <Loader2 className="h-12 w-12 text-green-600 mx-auto animate-spin mb-4" />
                        <p className="text-green-600">Generating yield projections...</p>
                      </div>
                    </div>
                  ) : result ? (
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={result.chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="month" stroke="#374151" />
                          <YAxis stroke="#374151" />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "rgba(255, 255, 255, 0.9)",
                              border: "1px solid #d1d5db",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend />
                          <Bar dataKey="predicted" fill="url(#greenGradient)" name="Predicted Yield" />
                          <Bar dataKey="optimal" fill="url(#limeGradient)" name="Optimal Yield" />
                          <defs>
                            <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#16a34a" stopOpacity={0.8} />
                              <stop offset="95%" stopColor="#16a34a" stopOpacity={0.3} />
                            </linearGradient>
                            <linearGradient id="limeGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#84cc16" stopOpacity={0.8} />
                              <stop offset="95%" stopColor="#84cc16" stopOpacity={0.3} />
                            </linearGradient>
                          </defs>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="h-64 flex items-center justify-center">
                      <p className="text-green-600">Chart will appear after prediction</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* Recommendations */}
          {result && (
            <Card className="glassmorphic border-green-200/50 mt-8">
              <CardHeader>
                <CardTitle className="text-green-800">Optimization Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {result.recommendations.map((recommendation, index) => (
                    <div key={index} className="flex items-start space-x-3 p-4 bg-green-50/50 rounded-lg">
                      <div className="bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-green-700">{recommendation}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-6">
                  <Button className="bg-green-600 hover:bg-green-700 text-white">Save Prediction</Button>
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-700 hover:bg-green-50 bg-transparent"
                  >
                    Export Report
                  </Button>
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-700 hover:bg-green-50 bg-transparent"
                  >
                    Schedule Consultation
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
