# 스타일리 (STYLISH) - 프리미엄 패션 브랜드 웹사이트

Next.js 16과 React 19로 제작된 모던한 패션 브랜드 웹사이트입니다.

## 🚀 빠른 시작

### 개발 서버 실행

```bash
# 의존성 설치
pnpm install

# 개발 서버 시작
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
# 프로덕션 빌드
pnpm build

# 프로덕션 서버 실행
pnpm start
```

## 📦 기술 스택

- **프레임워크**: Next.js 16.0.3
- **UI 라이브러리**: React 19.2.0
- **언어**: TypeScript
- **스타일링**: Tailwind CSS 4.1.9
- **UI 컴포넌트**: shadcn/ui + Radix UI
- **패키지 매니저**: pnpm

## 🌐 배포

이 프로젝트를 무료로 배포하는 방법은 [DEPLOYMENT.md](./DEPLOYMENT.md)를 참고하세요.

### 추천 배포 플랫폼
- **Vercel** (가장 추천) - Next.js 최적화
- **Netlify** - 안정적이고 사용하기 쉬움
- **Cloudflare Pages** - 무제한 대역폭

## 📁 프로젝트 구조

```
v0/
├── app/              # Next.js App Router
│   ├── layout.tsx   # 루트 레이아웃
│   ├── page.tsx     # 메인 페이지
│   └── globals.css  # 전역 스타일
├── components/       # React 컴포넌트
│   ├── header.tsx   # 헤더
│   ├── hero.tsx     # 히어로 섹션
│   ├── about.tsx    # 브랜드 소개
│   ├── values.tsx   # 브랜드 가치
│   ├── collections.tsx # 컬렉션
│   ├── footer.tsx   # 푸터
│   └── ui/          # shadcn/ui 컴포넌트
├── lib/             # 유틸리티
└── public/          # 정적 파일
```

## ✨ 주요 기능

- ✅ 반응형 디자인
- ✅ 부드러운 스크롤 네비게이션
- ✅ 모던한 UI/UX
- ✅ SEO 최적화
- ✅ Vercel Analytics 통합

## 📝 라이선스

이 프로젝트는 개인 프로젝트입니다.

