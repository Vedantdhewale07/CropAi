import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { Leaf, Camera, BarChart3, FileText, Droplets, Sun, Thermometer } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-lime-50 dark:from-green-950 dark:via-emerald-950 dark:to-lime-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glassmorphic border-b border-green-200/20 dark:border-green-800/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600 dark:text-green-400 animate-wave" />
              <span className="text-2xl font-bold text-green-800 dark:text-green-200">CropAI</span>
            </div>
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center space-x-6">
                <Link
                  href="/detection"
                  className="text-green-700 dark:text-green-300 hover:text-green-900 dark:hover:text-green-100 transition-colors"
                >
                  Disease Detection
                </Link>
                <Link
                  href="/prediction"
                  className="text-green-700 dark:text-green-300 hover:text-green-900 dark:hover:text-green-100 transition-colors"
                >
                  Yield Prediction
                </Link>
                <Link
                  href="/reports"
                  className="text-green-700 dark:text-green-300 hover:text-green-900 dark:hover:text-green-100 transition-colors"
                >
                  Reports
                </Link>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 via-lime-400/10 to-emerald-400/10 dark:from-green-600/10 dark:via-lime-600/10 dark:to-emerald-600/10 animate-pulse"></div>
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-green-800 dark:text-green-200 mb-6 text-balance">
              Empowering Farmers with{" "}
              <span className="bg-gradient-to-r from-green-600 to-lime-600 dark:from-green-400 dark:to-lime-400 bg-clip-text text-transparent">
                AI
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-green-700 dark:text-green-300 mb-8 text-pretty">
              Detect crop diseases instantly and predict yields accurately for healthier crops and better harvests
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/detection">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-lime-600 hover:from-green-700 hover:to-lime-700 text-white px-8 py-4 text-lg animate-glow"
                >
                  <Camera className="mr-2 h-5 w-5" />
                  Start AI Detection
                </Button>
              </Link>
              <Link href="/prediction">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-green-600 text-green-700 dark:text-green-300 hover:bg-green-50 dark:hover:bg-green-900/20 px-8 py-4 text-lg bg-transparent"
                >
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Predict Yield
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 opacity-20">
          <Leaf
            className="h-16 w-16 text-green-500 dark:text-green-400 animate-wave"
            style={{ animationDelay: "0s" }}
          />
        </div>
        <div className="absolute top-40 right-20 opacity-20">
          <Leaf className="h-12 w-12 text-lime-500 dark:text-lime-400 animate-wave" style={{ animationDelay: "1s" }} />
        </div>
        <div className="absolute bottom-20 left-1/4 opacity-20">
          <Leaf
            className="h-20 w-20 text-emerald-500 dark:text-emerald-400 animate-wave"
            style={{ animationDelay: "2s" }}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-800 dark:text-green-200 mb-4">
              Complete Agricultural AI Solution
            </h2>
            <p className="text-xl text-green-600 dark:text-green-400 max-w-2xl mx-auto text-pretty">
              From disease detection to yield prediction, everything you need to optimize your farming operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Disease Detection Card */}
            <Link href="/detection">
              <Card className="glassmorphic border-green-200/50 dark:border-green-800/50 hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-green-500 to-lime-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse-green">
                    <Camera className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-4">Disease Detection</h3>
                  <p className="text-green-600 dark:text-green-400 mb-6 text-pretty">
                    Upload or capture leaf images for instant AI-powered disease identification with treatment
                    recommendations
                  </p>
                  <Button className="bg-green-600 hover:bg-green-700 text-white">Try Detection</Button>
                </CardContent>
              </Card>
            </Link>

            {/* Yield Prediction Card */}
            <Link href="/prediction">
              <Card className="glassmorphic border-green-200/50 dark:border-green-800/50 hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-lime-500 to-yellow-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse-green">
                    <BarChart3 className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-4">Yield Prediction</h3>
                  <p className="text-green-600 dark:text-green-400 mb-6 text-pretty">
                    Input weather and soil data to get accurate yield forecasts and optimize your farming strategy
                  </p>
                  <Button className="bg-lime-600 hover:bg-lime-700 text-white">Predict Yield</Button>
                </CardContent>
              </Card>
            </Link>

            {/* Reports Dashboard Card */}
            <Link href="/reports">
              <Card className="glassmorphic border-green-200/50 dark:border-green-800/50 hover:shadow-xl transition-all duration-300 group cursor-pointer">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse-green">
                    <FileText className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-4">Smart Reports</h3>
                  <p className="text-green-600 dark:text-green-400 mb-6 text-pretty">
                    Track your crop health history and yield trends with comprehensive analytics and downloadable
                    reports
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">View Reports</Button>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-green-600 to-lime-600 dark:from-green-800 dark:to-lime-800">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-green-100 dark:text-green-200">Detection Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-green-100 dark:text-green-200">Farmers Helped</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25%</div>
              <div className="text-green-100 dark:text-green-200">Yield Improvement</div>
            </div>
          </div>
        </div>
      </section>

      {/* Weather Integration Preview */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-green-800 dark:text-green-200 mb-4">
              Real-time Agricultural Intelligence
            </h2>
            <p className="text-xl text-green-600 dark:text-green-400 max-w-2xl mx-auto text-pretty">
              Integrated weather data and soil analytics for comprehensive crop management
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="glassmorphic border-green-200/50 dark:border-green-800/50 text-center p-6 hover:shadow-lg transition-all duration-300">
              <Sun className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="font-bold text-green-800 dark:text-green-200 mb-2">Weather Monitoring</h3>
              <p className="text-green-600 dark:text-green-400 text-sm">Real-time weather data integration</p>
            </Card>

            <Card className="glassmorphic border-green-200/50 dark:border-green-800/50 text-center p-6 hover:shadow-lg transition-all duration-300">
              <Droplets className="h-12 w-12 text-blue-500 mx-auto mb-4" />
              <h3 className="font-bold text-green-800 dark:text-green-200 mb-2">Soil Analysis</h3>
              <p className="text-green-600 dark:text-green-400 text-sm">pH, nutrients, and moisture tracking</p>
            </Card>

            <Card className="glassmorphic border-green-200/50 dark:border-green-800/50 text-center p-6 hover:shadow-lg transition-all duration-300">
              <Thermometer className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h3 className="font-bold text-green-800 dark:text-green-200 mb-2">Climate Insights</h3>
              <p className="text-green-600 dark:text-green-400 text-sm">Temperature and humidity analysis</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-800 dark:bg-green-950 text-white py-12 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <Leaf className="h-8 w-8 text-lime-400" />
            <span className="text-2xl font-bold">CropAI</span>
          </div>
          <p className="text-green-200 dark:text-green-300 mb-4">
            Empowering farmers with AI-driven insights for sustainable agriculture
          </p>
          <div className="flex justify-center space-x-6 text-green-300 dark:text-green-400">
            <Link href="#" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
