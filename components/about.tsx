export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-balance text-foreground mb-6">
              시간을 초월한
              <br />
              아름다움을 추구합니다
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
              스타일리는 2010년 서울에서 시작된 프리미엄 패션 브랜드입니다. 우리는 트렌드를 따르기보다는 시대를 초월하는
              클래식한 아름다움을 추구합니다.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              모든 제품은 장인정신과 섬세한 디테일에 대한 집착으로 만들어지며, 착용하는 순간 당신의 자신감을 한층 더
              높여줄 것입니다.
            </p>
          </div>
          <div className="relative h-[400px] lg:h-[600px]">
            <img src="/elegant-fashion-designer-workspace-with-fabric-and.jpg" alt="About us" className="w-full h-full object-cover rounded" />
          </div>
        </div>
      </div>
    </section>
  )
}
