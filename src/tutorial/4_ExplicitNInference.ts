// 4. 타입스크립트의 명시형과 추론
/** 
 * 타입 어노테이션과 추론
 * 자바스크립트는 두 가지 타입을 제공하는 방법이 있다.
 * 1. 타입 명시 : 변수의 타입을 직접 명시하여 지정
 * 2. 형 추론 : 할당한 변수를 통해 자동으로 타입스크립트가 지정하는 방법
 * 
 * 각각의 접근 방법
 * 명시 타입
 * - 함수 파라미터나 반환형에 사용
 * - 객체 리터럴
 * - final 형이 아닌 값을 초기화 할 때,
 * 형 추론
 * - 단순한 값을 즉시 할당할 때,
 * - context로 부터 값을 관측할 때
*/

// 명시적 타입 어노테이션
// 타입스크립트에게 명시적으로 변수 값을 알려줌을 의미함
const greeting : string = "Hello, TypeScript!";
const userCount : number = 42;
const isLoading : boolean = true;
const scores : number[] = [100, 95, 98];

console.log(greeting, userCount, isLoading, scores);

// 함수 파라미터와 반환 값을 명시하는 것이 코드를 유지보수 및 문서화 하기 좋다.

// 함수의 타입 명시
function greet(name: string): string {
    return `Hello, ${name}!`;
}

console.log(greet("Alice"));
//greet(42); // error, not string parameter;

// 타입 추론
// 초기화한 값을 기반으로 타입을 추론 가능함

let username = "alice";
let score = 100;
let flags = [true, false, true];
function add(a: number, b: number) {
    return a+b;
}

console.log(username, score, flags, add(20,30));

// 추론이 빛날 때
// 객체 리터럴 추론
// 아래 예제는 타입 스크립트가 객체의 형태를 추론함
const user = {
    name : "Alice",
    age : 30,
    isAdmin : true,
};

// 타입스크립트는 해당 속성들이 존재함을 앎
console.log(user.name);
// console.log(user.email); // Error : 속성이 존재하지 않음

// 주의 : 형 추론은 편리하지만, 명시적 타입을 사용하는 것이 코드 유지보수에 유리함, 큰 코드베이스나 공용 API 같은 것

/// 타입 안정의 예시
// 타입스크립트는 개발 도중 형 관련 오류에 관해 이점이 있음

/// 타입 불일치 오류
// 명시적
let username2 : string = "alice";
//username2 = 42 ; // 에러 : 문자열이 아닌 값을 할당

// 묵시적
let score2 = 100; // 숫자형으로 추론함
//score = "high" // 에러 : 숫자가 아닌 값을 할당

/// 자바스크립트 vs 타입스크립트
/** 
 * 아래의 코드에서, 자바스크립트는 에러를 발생시키지만, 타입스크립트는 오류를 검출함
 * function add(a,b) {
 *  return a+b;
 * }
 * console.log(add("5", 3)); // "53"을 반환함 (문자열 연결)
 * 
 * function add( a : number, b : number) : number {
 *  return a+b;
 * }
 * 
 * console.log(add("5", 3)); // 에러 : 문자열은 숫자형 파라미터에 할당 될 수 없음
*/


// 타입스크립트가 형 추론을 할 수 없을 때,
/**
 * any type으로 지정하여 타입 체크를 비활성화 함
 * 아래의 예제에서 JSON.parse와 somthing은 any를 반환함
 */

const data = JSON.parse('{ "name": "Alice", "age": 30}');

let somthing; // any 타입이 됨
somthing = 'hello';
somthing = 42;

/**
 * any 타입은 피하기 권장함
 * any를 사용시, 타입스크립트의 형 확인이 무력화 되므로 아래와 같은 방법을 고려하여 대체하기 권장함
 * - 타입 어노테이션 사용
 * - 복잡한 객체를 위한 인터페이스 생성
 * - type guards를 사용
 * - tsconfig.json 파일에 noImplicitAny 활성
 */