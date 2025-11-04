
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="border-b bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
              Premium Notebooks for Every Purpose
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Discover our curated collection of high-quality notebooks designed
              for professionals, students, and creatives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70"
              >
                Shop Now
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Hero