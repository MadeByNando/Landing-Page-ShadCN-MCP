"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Link from "next/link"

const monthlyPlans = [
  {
    name: "Starter",
    price: "$49",
    period: "/month",
    description: "Perfect for small businesses getting started with AI analytics",
    features: [
      "Up to 10K monthly page views",
      "Real-time analytics dashboard",
      "Basic AI insights",
      "Email support",
      "3 custom reports"
    ],
    popular: false,
    cta: "Start Free Trial"
  },
  {
    name: "Growth",
    price: "$149",
    period: "/month",
    description: "Ideal for growing companies ready to scale with advanced insights",
    features: [
      "Up to 100K monthly page views",
      "Advanced AI predictions",
      "Custom segmentation",
      "Priority support",
      "Unlimited reports",
      "A/B testing tools"
    ],
    popular: true,
    cta: "Start Free Trial"
  },
  {
    name: "Enterprise",
    price: "$499",
    period: "/month",
    description: "For large organizations requiring enterprise-grade analytics",
    features: [
      "Unlimited page views",
      "White-label solution",
      "Dedicated account manager",
      "Custom integrations",
      "Advanced security",
      "24/7 phone support"
    ],
    popular: false,
    cta: "Contact Sales"
  }
]

const annualPlans = [
  {
    name: "Starter",
    price: "$39",
    period: "/month",
    originalPrice: "$49",
    description: "Perfect for small businesses getting started with AI analytics",
    features: [
      "Up to 10K monthly page views",
      "Real-time analytics dashboard",
      "Basic AI insights",
      "Email support",
      "3 custom reports"
    ],
    popular: false,
    cta: "Start Free Trial"
  },
  {
    name: "Growth",
    price: "$119",
    period: "/month",
    originalPrice: "$149",
    description: "Ideal for growing companies ready to scale with advanced insights",
    features: [
      "Up to 100K monthly page views",
      "Advanced AI predictions",
      "Custom segmentation",
      "Priority support",
      "Unlimited reports",
      "A/B testing tools"
    ],
    popular: true,
    cta: "Start Free Trial"
  },
  {
    name: "Enterprise",
    price: "$399",
    period: "/month",
    originalPrice: "$499",
    description: "For large organizations requiring enterprise-grade analytics",
    features: [
      "Unlimited page views",
      "White-label solution",
      "Dedicated account manager",
      "Custom integrations",
      "Advanced security",
      "24/7 phone support"
    ],
    popular: false,
    cta: "Contact Sales"
  }
]

function PricingCard({ plan, isAnnual = false }: { plan: typeof monthlyPlans[0] & { originalPrice?: string }, isAnnual?: boolean }) {
  return (
    <Card className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : 'border-border/50'} hover:shadow-lg transition-all duration-300`}>
      {plan.popular && (
        <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
          Most Popular
        </Badge>
      )}
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">{plan.name}</CardTitle>
        <div className="flex items-center justify-center gap-2 mt-4">
          <span className="text-4xl font-bold text-foreground">{plan.price}</span>
          <div className="text-left">
            {plan.originalPrice && isAnnual && (
              <div className="text-sm text-muted-foreground line-through">
                {plan.originalPrice}
              </div>
            )}
            <div className="text-muted-foreground">{plan.period}</div>
          </div>
        </div>
        {isAnnual && (
          <Badge variant="secondary" className="mt-2">
            Save 20%
          </Badge>
        )}
        <CardDescription className="mt-4">
          {plan.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="text-primary">✓</span>
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
        <Button 
          className="w-full" 
          variant={plan.popular ? "default" : "outline"}
          size="lg"
          asChild
        >
          <Link href={plan.cta === "Contact Sales" ? "/contact" : "/signup"}>
            {plan.cta}
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}

export function PricingSection() {
  return (
    <section className="py-20 sm:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
            Simple, transparent
            <span className="text-primary"> pricing</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect plan for your business. All plans include a 14-day free trial 
            with no credit card required.
          </p>
        </div>

        <Tabs defaultValue="monthly" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
              <TabsTrigger value="annual">Annual</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="monthly">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {monthlyPlans.map((plan, index) => (
                <PricingCard key={index} plan={plan} isAnnual={false} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="annual">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {annualPlans.map((plan, index) => (
                <PricingCard key={index} plan={plan} isAnnual={true} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            All plans include SSL security, 99.9% uptime, and 24/7 monitoring
          </p>
          <Button variant="outline" asChild>
            <Link href="/contact">Need a custom plan? Contact us</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
