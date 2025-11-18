# 빠른 시작 가이드

## Windows 사용자

### 가장 간단한 방법
1. **`start.bat`** 파일을 더블클릭하세요
2. 자동으로 설치 및 실행됩니다!

### 수동 실행
```bash
npm install
npm start
```

## Linux/Mac 사용자

```bash
chmod +x start.sh
./start.sh
```

또는

```bash
npm install
npm start
```

## 접속

브라우저에서 **http://localhost:3000** 으로 접속하세요.

## 문제 해결

### Node.js가 설치되지 않은 경우
1. https://nodejs.org 에서 Node.js를 다운로드하여 설치하세요
2. 설치 후 터미널을 다시 시작하세요
3. `node --version` 명령어로 설치 확인

### 포트가 이미 사용 중인 경우
- `vite.config.js` 파일에서 포트 번호를 변경할 수 있습니다
- 또는 다른 터미널에서 실행 중인 서버를 종료하세요

