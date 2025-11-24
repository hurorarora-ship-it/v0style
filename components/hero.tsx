"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  const scrollToCollections = () => {
    const collectionsSection = document.getElementById("collections")
    if (collectionsSection) {
      collectionsSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about")
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/elegant-fashion-clothing-store-interior-with-minim.jpg" alt="Fashion background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-5xl sm:text-6xl lg:text-8xl font-light tracking-tight text-balance text-foreground mb-6">
          당신의 스타일을
          <br />
          완성하다
        </h2>
        <p className="text-lg sm:text-xl lg:text-2xl font-light text-muted-foreground max-w-3xl mx-auto mb-12 text-balance leading-relaxed">
          세련된 디자인과 프리미엄 품질이 만나
          <br />
          당신만의 특별한 순간을 만들어갑니다
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="text-base px-8 py-6 bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={scrollToCollections}
          >
            컬렉션 둘러보기
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base px-8 py-6 border-foreground text-foreground hover:bg-foreground hover:text-background bg-transparent"
            onClick={scrollToAbout}
          >
            브랜드 스토리
          </Button>
        </div>
      </div>
    </section>
  )
}
