import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Calendar, CreditCard } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: "Search Activities",
      description:
        "Browse through various sports activities available in your city. Use filters to find exactly what you're looking for.",
    },
    {
      icon: Calendar,
      title: "Choose Date & Time",
      description: "Select your preferred date and time slot. Check availability and view pricing details.",
    },
    {
      icon: CreditCard,
      title: "Make Reservation",
      description: "Complete your booking with secure payment. Receive confirmation and enjoy your sports activity.",
    },
  ]

  return (
    <section id="how-it-works" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Booking your favorite sports activity is simple and straightforward
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <step.icon className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl font-semibold">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
