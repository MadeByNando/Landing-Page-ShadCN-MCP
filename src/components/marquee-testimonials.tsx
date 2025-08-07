"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    quote: "StatsAI revolutionized our analytics. 40% conversion boost in weeks!",
    name: "Sarah Chen",
    company: "TechFlow",
    avatar: "/avatars/sarah.jpg",
    initials: "SC"
  },
  {
    quote: "Predictive analytics changed everything. We anticipate trends before competitors.",
    name: "Marcus Rodriguez", 
    company: "ScaleUp Inc",
    avatar: "/avatars/marcus.jpg",
    initials: "MR"
  },
  {
    quote: "Real-time dashboards give us the agility needed in today's market.",
    name: "Emily Watson",
    company: "DataDriven Co",
    avatar: "/avatars/emily.jpg",
    initials: "EW"
  },
  {
    quote: "ROI was incredible. Platform paid for itself in the first month.",
    name: "David Kim",
    company: "GrowthLabs",
    avatar: "/avatars/david.jpg",
    initials: "DK"
  },
  {
    quote: "Finally, analytics that doesn't require a PhD. AI does the heavy lifting.",
    name: "Lisa Thompson",
    company: "Innovate Solutions",
    avatar: "/avatars/lisa.jpg",
    initials: "LT"
  },
  {
    quote: "Segmentation capabilities are unmatched. Discovered hidden customer segments.",
    name: "Alex Johnson",
    company: "UserFirst",
    avatar: "/avatars/alex.jpg",
    initials: "AJ"
  },
  {
    quote: "Game-changing insights. Our decision-making is now data-driven and precise.",
    name: "Rachel Park",
    company: "Precision Co",
    avatar: "/avatars/rachel.jpg",
    initials: "RP"
  },
  {
    quote: "Customer behavior predictions are spot-on. Revenue increased 60%.",
    name: "James Miller",
    company: "Revenue Plus",
    avatar: "/avatars/james.jpg",
    initials: "JM"
  },
  {
    quote: "The AI recommendations transformed our conversion funnel completely.",
    name: "Nina Patel",
    company: "ConvertMax",
    avatar: "/avatars/nina.jpg",
    initials: "NP"
  },
  {
    quote: "Best analytics investment we've made. Team productivity up 50%.",
    name: "Tom Wilson",
    company: "ProductiveTech",
    avatar: "/avatars/tom.jpg",
    initials: "TW"
  },
  {
    quote: "StatsAI's automation saved us 20 hours per week on reporting.",
    name: "Maria Garcia",
    company: "AutoFlow",
    avatar: "/avatars/maria.jpg",
    initials: "MG"
  },
  {
    quote: "Custom dashboards show exactly what matters to our business.",
    name: "Kevin Chang",
    company: "Focus Analytics",
    avatar: "/avatars/kevin.jpg",
    initials: "KC"
  },
  {
    quote: "Real-time alerts helped us catch issues before they became problems.",
    name: "Sophie Brown",
    company: "ProActive Systems",
    avatar: "/avatars/sophie.jpg",
    initials: "SB"
  },
  {
    quote: "The learning curve was minimal. Results were immediate and impressive.",
    name: "Daniel Lee",
    company: "Quick Results",
    avatar: "/avatars/daniel.jpg",
    initials: "DL"
  },
  {
    quote: "Integration with our existing tools was seamless and powerful.",
    name: "Anna Taylor",
    company: "Seamless Tech",
    avatar: "/avatars/anna.jpg",
    initials: "AT"
  },
  {
    quote: "Support team is exceptional. They helped us optimize everything.",
    name: "Michael Davis",
    company: "Optimized Solutions",
    avatar: "/avatars/michael.jpg",
    initials: "MD"
  },
  {
    quote: "A/B testing features helped us double our email campaign performance.",
    name: "Jennifer White",
    company: "Email Masters",
    avatar: "/avatars/jennifer.jpg",
    initials: "JW"
  },
  {
    quote: "Scalability is amazing. Handles our growing data needs effortlessly.",
    name: "Robert Green",
    company: "Scale Dynamics",
    avatar: "/avatars/robert.jpg",
    initials: "RG"
  },
  {
    quote: "Security features give us peace of mind with sensitive customer data.",
    name: "Laura Martinez",
    company: "Secure Analytics",
    avatar: "/avatars/laura.jpg",
    initials: "LM"
  },
  {
    quote: "Mobile dashboards keep us informed even when we're on the go.",
    name: "Chris Anderson",
    company: "Mobile First",
    avatar: "/avatars/chris.jpg",
    initials: "CA"
  }
]

function TestimonialCard({ testimonial, className = "" }: { testimonial: typeof testimonials[0], className?: string }) {
  return (
    <Card className={`flex-shrink-0 w-80 mx-3 border-border/50 hover:shadow-lg ${className}`}>
      <CardContent className="p-6">
        <div className="mb-4">
          <span className="text-primary text-lg">"</span>
          <p className="text-muted-foreground leading-relaxed inline text-sm">
            {testimonial.quote}
          </p>
          <span className="text-primary text-lg">"</span>
        </div>
        
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">
              {testimonial.initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="font-semibold text-foreground text-sm">
              {testimonial.name}
            </div>
            <div className="text-muted-foreground text-xs">
              {testimonial.company}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function MarqueeTestimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  
  // Split testimonials into two rows of 10 each
  const topRowTestimonials = testimonials.slice(0, 10)
  const bottomRowTestimonials = testimonials.slice(10, 20)

  useEffect(() => {
    if (sectionRef.current) {
      const cards = gsap.utils.toArray(".testimonial-card")
      
      // Set initial state immediately
      gsap.set(cards, {
        y: 100,
        opacity: 0,
        immediateRender: true
      })
      
      // Create scroll-triggered animation with stagger per card
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
        animation: gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: {
            each: 0.05,  // 50ms delay between each card
            from: "start"
          }
        })
      })
    }

    // Cleanup ScrollTrigger instances on unmount
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 overflow-hidden bg-muted/20">
      {/* Header Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-4">
          Trusted by teams worldwide
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          See what our customers have to say about StatsAI
        </p>
      </div>
      <div className="mb-8">
        {/* Top row - animates left */}
        <div className="flex animate-marquee-left">
          {/* First set */}
          {topRowTestimonials.map((testimonial, index) => (
            <TestimonialCard key={`top-1-${index}`} testimonial={testimonial} className="testimonial-card" />
          ))}
          {/* Duplicate set for seamless loop */}
          {topRowTestimonials.map((testimonial, index) => (
            <TestimonialCard key={`top-2-${index}`} testimonial={testimonial} className="testimonial-card" />
          ))}
        </div>
      </div>
      
      <div>
        {/* Bottom row - animates right */}
        <div className="flex animate-marquee-right">
          {/* First set */}
          {bottomRowTestimonials.map((testimonial, index) => (
            <TestimonialCard key={`bottom-1-${index}`} testimonial={testimonial} className="testimonial-card" />
          ))}
          {/* Duplicate set for seamless loop */}
          {bottomRowTestimonials.map((testimonial, index) => (
            <TestimonialCard key={`bottom-2-${index}`} testimonial={testimonial} className="testimonial-card" />
          ))}
        </div>
      </div>
    </section>
  )
}
