@echo off
echo 개발 서버를 시작합니다...
echo.
echo 의존성을 확인하고 설치 중...
call pnpm install
echo.
echo 개발 서버를 시작합니다...
call pnpm dev
pause

