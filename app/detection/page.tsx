"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ThemeToggle } from "@/components/theme-toggle"
import { Camera, Upload, Leaf, AlertTriangle, CheckCircle, ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { toast } from "sonner"

interface DetectionResult {
  disease: string
  confidence: number
  severity: "healthy" | "mild" | "moderate" | "severe"
  treatment: string[]
  description: string
}

export default function DetectionPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<DetectionResult | null>(null)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string)
        setResult(null)
        toast.success("Image uploaded successfully!", {
          description: "Ready for AI analysis",
          duration: 3000,
        })
      }
      reader.readAsDataURL(file)
    } else {
      toast.error("Invalid file type", {
        description: "Please upload an image file (JPG, PNG, etc.)",
        duration: 4000,
      })
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const simulateAnalysis = async () => {
    setIsAnalyzing(true)

    toast.info("AI analysis started", {
      description: "Processing your image with advanced algorithms...",
      duration: 2000,
    })

    await new Promise((resolve) => setTimeout(resolve, 3000))

    const mockResults: DetectionResult[] = [
      {
        disease: "Healthy Leaf",
        confidence: 94,
        severity: "healthy",
        treatment: ["Continue current care routine", "Monitor regularly", "Maintain proper watering"],
        description: "The leaf appears healthy with no signs of disease or stress.",
      },
      {
        disease: "Early Blight",
        confidence: 87,
        severity: "mild",
        treatment: [
          "Apply copper-based fungicide",
          "Improve air circulation",
          "Remove affected leaves",
          "Reduce overhead watering",
        ],
        description: "Early stage fungal infection causing small dark spots on leaves.",
      },
      {
        disease: "Bacterial Spot",
        confidence: 91,
        severity: "moderate",
        treatment: [
          "Use copper bactericide",
          "Remove infected plant parts",
          "Avoid overhead irrigation",
          "Improve plant spacing",
        ],
        description: "Bacterial infection causing water-soaked spots that turn brown with yellow halos.",
      },
      {
        disease: "Severe Leaf Curl",
        confidence: 89,
        severity: "severe",
        treatment: [
          "Immediate isolation",
          "Apply systemic treatment",
          "Consult agricultural expert",
          "Consider plant replacement",
        ],
        description: "Advanced viral infection causing severe leaf deformation and stunted growth.",
      },
    ]

    const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)]
    setResult(randomResult)
    setIsAnalyzing(false)

    if (randomResult.severity === "healthy") {
      toast.success("Analysis complete - Healthy crop detected!", {
        description: `${randomResult.confidence}% confidence`,
        duration: 5000,
      })
    } else if (randomResult.severity === "severe") {
      toast.error("Analysis complete - Severe issue detected", {
        description: `${randomResult.disease} identified with ${randomResult.confidence}% confidence`,
        duration: 6000,
      })
    } else {
      toast.warning("Analysis complete - Issue detected", {
        description: `${randomResult.disease} identified with ${randomResult.confidence}% confidence`,
        duration: 5000,
      })
    }
  }

  const saveToReports = () => {
    toast.success("Report saved successfully!", {
      description: "Added to your disease reports dashboard",
      duration: 3000,
    })
  }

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

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "healthy":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "mild":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "moderate":
        return <AlertTriangle className="h-5 w-5 text-orange-600" />
      case "severe":
        return <AlertTriangle className="h-5 w-5 text-red-600" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 dark:from-green-950 dark:via-emerald-950 dark:to-lime-950">
      <nav className="sticky top-0 z-50 glassmorphic border-b border-green-200/20 dark:border-green-800/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-5 w-5 text-green-600 dark:text-green-400" />
              <Leaf className="h-8 w-8 text-green-600 dark:text-green-400 animate-wave" />
              <span className="text-2xl font-bold text-green-800 dark:text-green-200">CropAI</span>
            </Link>
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-semibold text-green-800 dark:text-green-200">Disease Detection</h1>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <Card className="glassmorphic border-green-200/50 dark:border-green-800/50 mb-8">
            <CardHeader>
              <CardTitle className="text-2xl text-green-800 dark:text-green-200 text-center">
                Upload Leaf Image for Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
                  dragActive
                    ? "border-green-500 bg-green-50 dark:bg-green-900/20"
                    : "border-green-300 dark:border-green-700 hover:border-green-400 hover:bg-green-50/50 dark:hover:bg-green-900/10"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <div className="bg-gradient-to-br from-green-500 to-lime-500 w-16 h-16 rounded-full flex items-center justify-center animate-pulse-green">
                      <Upload className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
                      Drag & drop your leaf image here
                    </h3>
                    <p className="text-green-600 dark:text-green-400 mb-4">or click to browse from your device</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-gradient-to-r from-green-600 to-lime-600 hover:from-green-700 hover:to-lime-700 text-white"
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Choose File
                    </Button>

                    <Button
                      onClick={() => cameraInputRef.current?.click()}
                      variant="outline"
                      className="border-green-600 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                    >
                      <Camera className="mr-2 h-4 w-4" />
                      Take Photo
                    </Button>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileInput}
                    className="hidden"
                  />

                  <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {selectedImage && (
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="glassmorphic border-green-200/50 dark:border-green-800/50">
                <CardHeader>
                  <CardTitle className="text-green-800 dark:text-green-200">Selected Image</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <Image
                      src={selectedImage || "/placeholder.svg"}
                      alt="Selected leaf"
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-4 text-center">
                    <Button
                      onClick={simulateAnalysis}
                      disabled={isAnalyzing}
                      className="bg-gradient-to-r from-lime-600 to-emerald-600 hover:from-lime-700 hover:to-emerald-700 text-white animate-glow"
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <Leaf className="mr-2 h-4 w-4" />
                          Detect Disease
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="glassmorphic border-green-200/50 dark:border-green-800/50">
                <CardHeader>
                  <CardTitle className="text-green-800 dark:text-green-200">Analysis Results</CardTitle>
                </CardHeader>
                <CardContent>
                  {isAnalyzing ? (
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="bg-gradient-to-r from-green-500 to-lime-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-green">
                          <Loader2 className="h-8 w-8 text-white animate-spin" />
                        </div>
                        <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
                          AI Analysis in Progress
                        </h3>
                        <p className="text-green-600 dark:text-green-400 mb-4">
                          Processing your image with advanced AI algorithms...
                        </p>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-green-700 dark:text-green-300">
                          <span>Analyzing leaf structure...</span>
                          <span>100%</span>
                        </div>
                        <Progress value={100} className="h-2" />

                        <div className="flex justify-between text-sm text-green-700 dark:text-green-300">
                          <span>Detecting patterns...</span>
                          <span>85%</span>
                        </div>
                        <Progress value={85} className="h-2" />

                        <div className="flex justify-between text-sm text-green-700 dark:text-green-300">
                          <span>Generating recommendations...</span>
                          <span>60%</span>
                        </div>
                        <Progress value={60} className="h-2" />
                      </div>
                    </div>
                  ) : result ? (
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="flex items-center justify-center space-x-2 mb-2">
                          {getSeverityIcon(result.severity)}
                          <h3 className="text-xl font-bold text-green-800 dark:text-green-200">{result.disease}</h3>
                        </div>

                        <Badge className={`${getSeverityColor(result.severity)} text-white mb-2`}>
                          {result.severity.toUpperCase()}
                        </Badge>

                        <div className="text-sm text-green-600 dark:text-green-400 mb-4">
                          Confidence: {result.confidence}%
                        </div>

                        <Progress value={result.confidence} className="h-2 mb-4" />

                        <p className="text-green-700 dark:text-green-300 text-sm">{result.description}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">
                          Treatment Recommendations:
                        </h4>
                        <ul className="space-y-2">
                          {result.treatment.map((treatment, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                              <span className="text-green-700 dark:text-green-300 text-sm">{treatment}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-col space-y-2">
                        <Button onClick={saveToReports} className="bg-green-600 hover:bg-green-700 text-white">
                          Save to Reports
                        </Button>
                        <Button
                          variant="outline"
                          className="border-green-600 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20 bg-transparent"
                        >
                          Get Expert Consultation
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Leaf className="h-16 w-16 text-green-300 dark:text-green-600 mx-auto mb-4" />
                      <p className="text-green-600 dark:text-green-400">
                        Upload an image and click "Detect Disease" to see AI analysis results
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
