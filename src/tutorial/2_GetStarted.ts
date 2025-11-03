/**
 * 
 * 1. Typescript Compiler 
 * 1-1. typescript를 사용하기 위해선 typescript compiler가 필요, 여기선 node.js의 npm을 사용
 * 1-2. npm install typescript --save-dev
 * 1-3. 현재 작업 디렉토리에서 npx tsc로 compiler 설치 여부를 확인 (버전 및 명령어 관련 옵션들이 제공됨)
 * 
 * 2. compiler 설정하기
 * 2-1. tsconfig.json 파일을 통해 설저 가능함.
 * 2-2. npx tsc --init 으로 현재 작업 디렉토리에 tsconfig.json 생성
 * 2-3. tsconfig.json에 다음과 같이 내용 지정 
 * {
  "include": ["src"],
  "compilerOptions": {
    "outDir": "./build"
    }
   }
 * 타입스크립트 프로젝트가 존재하는(tsconfig.json이 존재하는) 작업 폴더의 src 폴더에서 .ts 파일들을 컴파일함,
 * 컴파일 결과를 작업 폴더의 build 폴더에 산출
 * 
 */

// 첫번째 타입 스크립트 프로그램
function greet(name: string): string {
    return `Hello, ${name}!`;
}

const message: string = greet("World!");
console.log(message);