"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const features = [
  {
    title: "Real-time Analytics",
    description: "Get instant insights into your website performance with live data streaming and real-time dashboards.",
    badge: "Live Data",
    icon: "📊"
  },
  {
    title: "AI-Powered Insights",
    description: "Our machine learning algorithms automatically identify trends, anomalies, and opportunities in your data.",
    badge: "AI Powered",
    icon: "🤖"
  },
  {
    title: "Conversion Optimization",
    description: "Boost your sales with intelligent recommendations based on user behavior and conversion patterns.",
    badge: "Sales Boost",
    icon: "💰"
  },
  {
    title: "Predictive Analytics",
    description: "Forecast future trends and user behavior to make data-driven decisions before your competition.",
    badge: "Future Ready",
    icon: "🔮"
  },
  {
    title: "Custom Dashboards",
    description: "Build personalized dashboards that focus on the metrics that matter most to your business.",
    badge: "Customizable",
    icon: "🎯"
  },
  {
    title: "Advanced Segmentation",
    description: "Segment your audience with precision using AI-driven behavioral and demographic analysis.",
    badge: "Smart Targeting",
    icon: "🎪"
  }
]

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Everything you need to
            <span className="text-primary"> dominate</span> your market
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Harness the power of AI-driven analytics to understand your customers, 
            optimize conversions, and accelerate growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">{feature.icon}</span>
                  <Badge variant="outline" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
