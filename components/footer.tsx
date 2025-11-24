export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold tracking-tight mb-4">STYLISH</h3>
            <p className="text-base text-primary-foreground/80 leading-relaxed max-w-md">
              시간을 초월한 아름다움을 추구하는
              <br />
              프리미엄 패션 브랜드
            </p>
          </div>

          <div>
            <h4 className="text-lg font-normal mb-4">바로가기</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#about"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  브랜드 소개
                </a>
              </li>
              <li>
                <a
                  href="#values"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  우리의 가치
                </a>
              </li>
              <li>
                <a
                  href="#collections"
                  className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  컬렉션
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-normal mb-4">문의</h4>
            <ul className="space-y-2">
              <li className="text-sm text-primary-foreground/80">서울시 강남구 청담동 123-45</li>
              <li className="text-sm text-primary-foreground/80">Tel: 02-1234-5678</li>
              <li className="text-sm text-primary-foreground/80">Email: info@stylish.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">© 2025 STYLISH. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
