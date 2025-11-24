import { Button } from "@/components/ui/button"

export default function Collections() {
  const collections = [
    {
      title: "우먼즈 컬렉션",
      description: "우아함과 세련됨이 담긴 여성 컬렉션",
      image: "/elegant-womens-fashion-clothing-hanging.jpg",
    },
    {
      title: "멘즈 컬렉션",
      description: "모던하고 클래식한 남성 컬렉션",
      image: "/stylish-mens-fashion-clothing-and-accessories.jpg",
    },
    {
      title: "액세서리",
      description: "스타일을 완성하는 프리미엄 액세서리",
      image: "/luxury-fashion-accessories-and-jewelry.jpg",
    },
  ]

  return (
    <section id="collections" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-balance text-foreground mb-6">
            최신 컬렉션
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            시즌마다 새롭게 선보이는 스타일리의 특별한 컬렉션들을 만나보세요
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-12">
          {collections.map((collection, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-6 rounded">
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.title}
                  className="w-full h-[500px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
              </div>
              <h3 className="text-2xl lg:text-3xl font-normal text-foreground mb-3">{collection.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{collection.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            variant="outline"
            className="text-base px-8 py-6 border-foreground text-foreground hover:bg-foreground hover:text-background bg-transparent"
          >
            전체 컬렉션 보기
          </Button>
        </div>
      </div>
    </section>
  )
}
