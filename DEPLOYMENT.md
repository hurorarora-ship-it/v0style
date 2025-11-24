# 무료 배포 가이드

이 Next.js 프로젝트를 무료로 배포하는 방법입니다.

## 🚀 방법 1: Vercel (가장 추천 ⭐)

**Vercel은 Next.js를 만든 회사로, 가장 간단하고 최적화된 배포 방법입니다.**

### 장점
- ✅ 완전 무료 (개인 프로젝트)
- ✅ 자동 HTTPS
- ✅ 자동 배포 (GitHub 연동)
- ✅ Next.js 최적화
- ✅ 글로벌 CDN
- ✅ 커스텀 도메인 지원

### 배포 방법

#### 1단계: GitHub에 코드 업로드
```bash
# Git 초기화 (아직 안 했다면)
git init
git add .
git commit -m "Initial commit"

# GitHub에 새 저장소 생성 후
git remote add origin https://github.com/사용자명/저장소명.git
git branch -M main
git push -u origin main
```

#### 2단계: Vercel 배포
1. [vercel.com](https://vercel.com) 접속
2. "Sign Up" → GitHub 계정으로 로그인
3. "Add New Project" 클릭
4. GitHub 저장소 선택
5. 설정 확인:
   - **Framework Preset**: Next.js (자동 감지)
   - **Build Command**: `pnpm build` (또는 자동)
   - **Output Directory**: `.next` (자동)
   - **Install Command**: `pnpm install`
6. "Deploy" 클릭
7. 완료! 🎉

### 배포 후
- 자동으로 `https://프로젝트명.vercel.app` URL 생성
- 코드를 푸시할 때마다 자동 재배포
- Vercel Analytics는 이미 설정되어 있음

---

## 🌐 방법 2: Netlify

### 배포 방법
1. [netlify.com](https://netlify.com) 접속
2. GitHub 계정으로 로그인
3. "Add new site" → "Import an existing project"
4. GitHub 저장소 선택
5. 빌드 설정:
   - **Build command**: `pnpm build`
   - **Publish directory**: `.next`
   - **Install command**: `pnpm install`
6. "Deploy site" 클릭

### Netlify 설정 파일 생성 (선택사항)
프로젝트 루트에 `netlify.toml` 파일 생성:
```toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## ☁️ 방법 3: Cloudflare Pages

### 배포 방법
1. [pages.cloudflare.com](https://pages.cloudflare.com) 접속
2. GitHub 계정으로 로그인
3. "Create a project" → 저장소 선택
4. 빌드 설정:
   - **Framework preset**: Next.js
   - **Build command**: `pnpm build`
   - **Build output directory**: `.next`
5. "Save and Deploy" 클릭

---

## 🚂 방법 4: Railway

### 배포 방법
1. [railway.app](https://railway.app) 접속
2. GitHub 계정으로 로그인
3. "New Project" → "Deploy from GitHub repo"
4. 저장소 선택
5. 자동으로 감지되지만, 필요시 설정:
   - **Start Command**: `pnpm start`
   - **Build Command**: `pnpm build`

---

## 📦 방법 5: Render

### 배포 방법
1. [render.com](https://render.com) 접속
2. GitHub 계정으로 로그인
3. "New +" → "Web Service"
4. 저장소 선택
5. 설정:
   - **Build Command**: `pnpm install && pnpm build`
   - **Start Command**: `pnpm start`
   - **Environment**: Node

---

## 🔧 배포 전 체크리스트

### 1. .gitignore 확인
`.gitignore` 파일에 다음이 포함되어 있는지 확인:
```
node_modules
.next
.env*.local
```

### 2. 환경 변수 (현재 프로젝트는 불필요)
만약 나중에 환경 변수가 필요하면:
- Vercel: 프로젝트 설정 → Environment Variables
- Netlify: Site settings → Environment variables

### 3. 빌드 테스트
배포 전 로컬에서 빌드 테스트:
```bash
pnpm build
pnpm start
```

---

## 📊 무료 플랜 비교

| 플랫폼 | 무료 플랜 | 제한사항 |
|--------|----------|---------|
| **Vercel** | ✅ 무제한 | 대역폭 100GB/월 |
| **Netlify** | ✅ 무제한 | 대역폭 100GB/월 |
| **Cloudflare Pages** | ✅ 무제한 | 대역폭 무제한 |
| **Railway** | ✅ $5 크레딧/월 | 사용량 초과 시 과금 |
| **Render** | ✅ 무료 | 15분 비활성 시 슬리핑 |

---

## 🎯 추천 순위

1. **Vercel** ⭐⭐⭐⭐⭐ (Next.js 최적화, 가장 쉬움)
2. **Netlify** ⭐⭐⭐⭐ (안정적, 좋은 UI)
3. **Cloudflare Pages** ⭐⭐⭐⭐ (무제한 대역폭)
4. **Railway** ⭐⭐⭐ (유연함)
5. **Render** ⭐⭐⭐ (슬리핑 있음)

---

## 💡 팁

- **커스텀 도메인**: 모든 플랫폼에서 무료로 지원
- **자동 배포**: GitHub에 푸시하면 자동 재배포
- **프리뷰 배포**: Pull Request마다 미리보기 URL 생성 (Vercel, Netlify)

---

## 🆘 문제 해결

### 빌드 실패 시
```bash
# 로컬에서 빌드 테스트
pnpm build

# 에러 확인 후 수정
```

### 이미지 로딩 문제
- `next.config.mjs`에서 `images.unoptimized: true` 설정되어 있어 문제없음

### TypeScript 에러
- `next.config.mjs`에서 `ignoreBuildErrors: true` 설정되어 있어 빌드는 통과함

