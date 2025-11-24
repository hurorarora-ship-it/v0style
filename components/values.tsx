export default function Values() {
  const values = [
    {
      number: "01",
      title: "지속 가능성",
      description: "환경을 생각하는 윤리적인 생산 방식으로 모든 제품을 만들어갑니다.",
    },
    {
      number: "02",
      title: "장인정신",
      description: "숙련된 장인들의 손길로 완성되는 프리미엄 품질을 약속합니다.",
    },
    {
      number: "03",
      title: "혁신적 디자인",
      description: "클래식한 감성과 현대적인 실루엣의 완벽한 조화를 추구합니다.",
    },
  ]

  return (
    <section id="values" className="py-20 lg:py-32 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-balance text-foreground mb-6">
            우리의 핵심 가치
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            스타일리가 추구하는 세 가지 철학을 소개합니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {values.map((value) => (
            <div key={value.number} className="text-center">
              <div className="text-5xl lg:text-6xl font-light text-muted-foreground mb-6">{value.number}</div>
              <h3 className="text-2xl lg:text-3xl font-normal text-foreground mb-4">{value.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
