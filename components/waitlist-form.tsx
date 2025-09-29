"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { trackEvent, DogDaycareEvents } from "@/lib/amplitude"
import { toast } from "sonner"
import { sendWaitlistEmail, initEmailJS } from "@/lib/emailjs"

export function WaitlistForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formStarted, setFormStarted] = useState(false)
  const [hasBeenViewed, setHasBeenViewed] = useState(false)
  const formRef = useRef<HTMLElement>(null)

  // Track when the form comes into viewport using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasBeenViewed) {
          trackEvent(DogDaycareEvents.WAITLIST_FORM_VIEWED)
          setHasBeenViewed(true)
          // Once viewed, we can disconnect the observer
          observer.disconnect()
        }
      },
      {
        threshold: 0.3, // Trigger when 30% of the form is visible
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before it's fully visible
      }
    )

    if (formRef.current) {
      observer.observe(formRef.current)
    }

    return () => observer.disconnect()
  }, [hasBeenViewed])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // Get form data for analytics
    const formData = new FormData(e.currentTarget)
    const firstName = formData.get('firstName') as string
    const lastName = formData.get('lastName') as string
    const email = formData.get('email') as string
    const dogInfo = formData.get('dogInfo') as string
    const startDate = formData.get('startDate') as string

    try {
      // Track form submission attempt
      trackEvent(DogDaycareEvents.WAITLIST_FORM_SUBMITTED, {
        first_name: firstName,
        last_name: lastName,
        email: email,
        dog_info: dogInfo,
        start_date: startDate,
      })

      // Send email via EmailJS
      const emailParams = {
        name: `${firstName} ${lastName}`.trim(),
        time: startDate || 'Not specified',
        email: email,
        dog_details: dogInfo || 'No details provided',
      }

      await sendWaitlistEmail(emailParams)

      // Show success toast
      toast.success("🎉 Welcome to the waitlist!", {
        description: `Thanks ${firstName}! You're #47 on our waitlist. We'll notify you about our grand opening soon.`,
        duration: 5000,
      })

      setIsLoading(false)
      setIsSubmitted(true)
    } catch (error) {
      // Track form error
      trackEvent(DogDaycareEvents.WAITLIST_FORM_ERROR, {
        error_message: error instanceof Error ? error.message : 'Unknown error',
      })
      
      // Show error toast
      toast.error("Oops! Something went wrong", {
        description: "Please try again or contact us if the problem persists.",
        duration: 4000,
      })
      
      setIsLoading(false)
    }
  }

  const handleFormStart = () => {
    if (!formStarted) {
      trackEvent(DogDaycareEvents.WAITLIST_FORM_STARTED)
      setFormStarted(true)
    }
  }

  if (isSubmitted) {
    return (
      <section id="waitlist" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <Card className="text-center p-8">
              <CardContent className="space-y-6">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-3xl">✅</span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">You're on the list!</h3>
                  <p className="text-muted-foreground">
                    Thank you for joining our waitlist. We'll be in touch soon with updates about our opening and early
                    access opportunities.
                  </p>
                </div>
                <Badge variant="secondary" className="text-sm">
                  Waitlist Position: #47
                </Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={formRef} id="waitlist" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="secondary" className="w-fit mx-auto">
              🚀 Early Access Available
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-balance">Secure your spot today</h2>
            <p className="text-xl text-muted-foreground text-pretty">
              Join our waitlist to be among the first to experience premium dog daycare in Brampton. Limited spots
              available for our grand opening.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-center">Join the Waitlist</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input 
                      id="firstName" 
                      name="firstName" 
                      required 
                      onFocus={handleFormStart}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input 
                      id="lastName" 
                      name="lastName" 
                      required 
                      onFocus={handleFormStart}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    name="email" 
                    type="email" 
                    required 
                    onFocus={handleFormStart}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dogInfo">Tell us about your dog(s)</Label>
                  <Textarea
                    id="dogInfo"
                    name="dogInfo"
                    placeholder="Breed, age, size, temperament, special needs..."
                    className="min-h-[100px]"
                    onFocus={handleFormStart}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="startDate">Preferred Start Date</Label>
                  <Input 
                    id="startDate" 
                    name="startDate" 
                    type="date" 
                    onFocus={handleFormStart}
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Joining Waitlist..." : "Join the Waitlist"}
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  By joining our waitlist, you'll receive updates about our opening date, special offers, and early
                  access opportunities.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
