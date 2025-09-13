"use client"

export function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Book Your Sports Activities</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto text-pretty">
            Discover and reserve amazing sports facilities across Indonesia. From football fields to basketball courts,
            find your perfect venue.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => document.getElementById("activities")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Browse Activities
            </button>
            <button
              onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
              className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent border px-6 py-3 rounded-lg font-medium transition-colors"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
