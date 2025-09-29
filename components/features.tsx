import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: "🏠",
    title: "Safe Environment",
    description:
      "Climate-controlled facility with secure indoor and outdoor play areas designed for your dog's comfort and safety.",
  },
  {
    icon: "👥",
    title: "Expert Staff",
    description:
      "Trained professionals who understand dog behavior and provide individualized attention to every furry guest.",
  },
  {
    icon: "🎾",
    title: "Supervised Play",
    description:
      "Structured playtime with dogs of similar size and temperament, ensuring positive social interactions.",
  },
  {
    icon: "📱",
    title: "Daily Updates",
    description: "Receive photos and updates throughout the day so you know your pup is happy and well-cared for.",
  },
  {
    icon: "🚿",
    title: "Grooming Services",
    description:
      "Optional add-on services including baths, nail trims, and basic grooming to keep your dog looking their best.",
  },
  {
    icon: "🕐",
    title: "Flexible Hours",
    description:
      "Extended hours to accommodate your work schedule, with early drop-off and late pickup options available.",
  },
]

export function Features() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-balance">Why choose PawPals Daycare?</h2>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            We're committed to providing the highest quality care for your beloved pets in a safe, fun environment.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl">
                  {feature.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
