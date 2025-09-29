"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { trackEvent, DogDaycareEvents } from "@/lib/amplitude"

export function Hero() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <Badge variant="secondary" className="w-fit">
              🎉 Opening Soon in Brampton
            </Badge>

            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                Premium dog daycare
                <span className="text-primary"> coming to Brampton</span>
              </h1>

              <p className="text-xl text-muted-foreground text-pretty leading-relaxed max-w-2xl">
                Join our waitlist to secure your spot at Brampton's most trusted dog daycare. Professional care,
                supervised play, and peace of mind for busy pet parents.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                asChild 
                className="text-lg px-8"
                onClick={() => trackEvent(DogDaycareEvents.HERO_CTA_CLICKED, { cta_text: 'Join the Waitlist' })}
              >
                <a href="#waitlist">Join the Waitlist</a>
              </Button>
            </div>

            <div className="flex items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span>Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                <span>Experienced Staff</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-accent/20 flex items-center justify-center">
              <img
                src="/happy-dogs-playing-in-a-modern-daycare-facility.jpg"
                alt="Happy dogs playing at PawPals Daycare"
                className="rounded-2xl object-cover w-full h-full"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⭐</span>
                </div>
                <div>
                  <div className="font-semibold">5.0 Rating</div>
                  <div className="text-sm text-muted-foreground">From beta families</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
