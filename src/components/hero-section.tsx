"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const buttonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (headlineRef.current && buttonRef.current) {
      // Set initial state for all characters and button
      gsap.set(".char", { y: 100, opacity: 0 })
      gsap.set(buttonRef.current, { y: 30, opacity: 0 })
      
      // Create timeline for coordinated animation
      const tl = gsap.timeline()
      
      // Animate characters with stagger
      tl.to(".char", {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger: {
          amount: 1.5,
          from: "start"
        },
        delay: 0.3
      })
      
      // Animate button after characters complete
      tl.to(buttonRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)"
      }, "-=0.2") // Start slightly before characters finish
    }
  }, [])

  const renderAnimatedText = (text: string, className?: string) => {
    const words = text.split(' ')
    
    return words.map((word, wordIndex) => (
      <div key={wordIndex} className="inline-block overflow-hidden mr-4 last:mr-0">
        {word.split('').map((char, charIndex) => (
          <span
            key={`${wordIndex}-${charIndex}`}
            className={`char inline-block ${className || ''}`}
          >
            {char}
          </span>
        ))}
      </div>
    ))
  }

  return (
    <section className="relative min-h-screen flex items-end justify-start">
      {/* Background div for unicorn.studio interactive element */}
      <div 
        id="unicorn-studio-background"
        className="absolute inset-0 z-0 w-full h-full"
        data-purpose="unicorn-studio-interactive-background"
      >
        <div 
          data-us-project="nFomGdbdMfJxCKYM64zv" 
          className="w-full h-full"
          suppressHydrationWarning={true}
        ></div>
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-4xl">
          <h1 
            ref={headlineRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-foreground leading-none"
          >
            <div className="flex flex-wrap leading-none">
              {renderAnimatedText("INTELLIGENT")}
            </div>
            <div className="flex flex-wrap leading-none">
              {renderAnimatedText("ANALYTICS,")}
            </div>
            <div className="flex flex-wrap leading-none">
              {renderAnimatedText("FINALLY.", "text-primary")}
            </div>
          </h1>
          
          <div ref={buttonRef} className="mt-8 sm:mt-10 lg:mt-12">
            <Button size="lg" className="text-base sm:text-lg px-8 sm:px-10 py-3 sm:py-4" asChild>
              <Link href="/try">Try it out</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
