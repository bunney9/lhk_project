#!/bin/bash

echo "===================================="
echo "CheersMaster 실행 중..."
echo "===================================="
echo ""

if [ ! -d "node_modules" ]; then
    echo "의존성 패키지를 설치하는 중..."
    npm install
    echo ""
fi

echo "개발 서버를 시작합니다..."
echo "브라우저에서 http://localhost:3000 으로 접속하세요."
echo "종료하려면 Ctrl+C를 누르세요."
echo ""

npm run dev

