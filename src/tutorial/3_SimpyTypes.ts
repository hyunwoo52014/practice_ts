/**
 * 타입스크립트는 고정된 모양을 추가함으로서 자바스크립트를 향상시킨다.
 * 앰에서 복잡한 형태의 타입으로 형태를 만들 수 있게 도와줌.
 * 이번 섹션에선 5가지 원시 타입에 대해 소개함.
 */

// Boolean (논리값)
let isActive: boolean = true;
let hasPermission = false; // 이 표현식은 typescript에서 boolean 타입으로 추정함

console.log("Boolean", isActive, hasPermission);

// Number (숫자값)
let decimal: number = 6;
let hex: number = 0xf00d; // 16진수값
let binary: number = 0b1010 // 이진값
let octal: number = 0o744; // 8진수 값
let float: number = 3.14; // float형식 값

console.log("Number", decimal, hex, binary, octal, float);

// String (문자열), 따옴표('), 쌍따옴표(""), 백틱(`)을 사용 가능
let color: string = "blue";
let fullName: string = 'John Doe';
let age: number = 10;
let sentence: string = `Hello, my name is ${fullName} and I'll be ${age + 1} next year.`;

console.log("String", color, fullName, age, sentence);

// BigInt (ES2020+, 큰 수)
// 2의 53제곱 -1 까지 표현 가능, n 접미사를 통해 만든다.
const bigNumber: bigint = 9007199254740991n;
const hugeNumber = BigInt(9007199254740991); // 대체 구문

console.log("BigInt", bigNumber, hugeNumber);

// Symbol (상징)
// 특별한 식별자를 만든다. 유일한 속성 키나 제약을 만드는데 유용하다.
const uniqueKey: symbol = Symbol('description');
const obj = {
    [uniqueKey]: 'This is a unique property'
};

console.log("Symbol",obj[uniqueKey]); // 유일한 속성에 해당함.
