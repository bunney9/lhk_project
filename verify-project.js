// 프로젝트 검증 스크립트
const fs = require('fs');
const path = require('path');

console.log('🔍 프로젝트 구조 검증 중...\n');

const requiredFiles = [
  'package.json',
  'vite.config.js',
  'index.html',
  'src/main.jsx',
  'src/App.jsx',
  'src/index.css',
  'src/components/Header.jsx',
  'src/pages/Home.jsx',
  'src/pages/Recommend.jsx',
  'src/pages/Popular.jsx',
  'src/pages/Write.jsx',
  'src/pages/Help.jsx',
  'src/styles/GlobalStyles.js',
  'src/data/toasts.js'
];

let allFilesExist = true;
const missingFiles = [];

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - 파일이 없습니다!`);
    allFilesExist = false;
    missingFiles.push(file);
  }
});

console.log('\n📦 package.json 검증...');
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  const requiredDeps = ['react', 'react-dom', 'react-router-dom', 'styled-components'];
  const requiredDevDeps = ['vite', '@vitejs/plugin-react'];
  
  console.log('\n의존성 확인:');
  requiredDeps.forEach(dep => {
    if (packageJson.dependencies && packageJson.dependencies[dep]) {
      console.log(`  ✅ ${dep}: ${packageJson.dependencies[dep]}`);
    } else {
      console.log(`  ❌ ${dep} - 누락됨`);
      allFilesExist = false;
    }
  });
  
  console.log('\n개발 의존성 확인:');
  requiredDevDeps.forEach(dep => {
    if (packageJson.devDependencies && packageJson.devDependencies[dep]) {
      console.log(`  ✅ ${dep}: ${packageJson.devDependencies[dep]}`);
    } else {
      console.log(`  ❌ ${dep} - 누락됨`);
      allFilesExist = false;
    }
  });
  
  console.log('\n스크립트 확인:');
  const requiredScripts = ['dev', 'build', 'start'];
  requiredScripts.forEach(script => {
    if (packageJson.scripts && packageJson.scripts[script]) {
      console.log(`  ✅ ${script}: ${packageJson.scripts[script]}`);
    } else {
      console.log(`  ❌ ${script} - 누락됨`);
      allFilesExist = false;
    }
  });
  
} catch (error) {
  console.log(`❌ package.json 읽기 실패: ${error.message}`);
  allFilesExist = false;
}

console.log('\n📄 주요 파일 내용 검증...');

// App.jsx에서 라우트 확인
try {
  const appContent = fs.readFileSync('src/App.jsx', 'utf8');
  const routes = ['/', '/recommend', '/popular', '/write', '/help'];
  routes.forEach(route => {
    if (appContent.includes(`path="${route}"`)) {
      console.log(`  ✅ 라우트 ${route} 발견`);
    } else {
      console.log(`  ❌ 라우트 ${route} 누락`);
      allFilesExist = false;
    }
  });
} catch (error) {
  console.log(`  ❌ App.jsx 읽기 실패: ${error.message}`);
}

// 데이터 파일 확인
try {
  const toastsContent = fs.readFileSync('src/data/toasts.js', 'utf8');
  if (toastsContent.includes('export const toasts')) {
    console.log('  ✅ 건배사 데이터 파일 정상');
  } else {
    console.log('  ❌ 건배사 데이터 파일 형식 오류');
    allFilesExist = false;
  }
} catch (error) {
  console.log(`  ❌ toasts.js 읽기 실패: ${error.message}`);
  allFilesExist = false;
}

console.log('\n' + '='.repeat(50));
if (allFilesExist && missingFiles.length === 0) {
  console.log('✅ 모든 검증 통과! 프로젝트가 정상적으로 구성되었습니다.');
  process.exit(0);
} else {
  console.log('❌ 일부 검증 실패:');
  missingFiles.forEach(file => {
    console.log(`   - ${file}`);
  });
  process.exit(1);
}

