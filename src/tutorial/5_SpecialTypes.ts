// 타입스크립트의 특수 타입

/**
 * 타입 스크립트는 몇몇 특정 행위를 위한 타입을 갖고 있음
 * 다양한 시나리오에서 타입 안정을 제공함.
 */

// 타입 any
/**
 * 타입스크립트에서 any는 가장 유연합 타입임
 * 특정 변수들의 타입 확인을 넘기라고 컴파일러에게 맗해주는 것이 핵심임
 * 타입스크립트의 형 확인 시스템을 우회하는 용도로 사용 가능하다.
 * 
 * any의 사용 시점 :
 * - javascript 코드를 typescript로 이식 할 때,
 * - 타입을 모르는 동적 컨텐츠를 사용할 때,
 * - 특정 상황에서 타입 체크를 쓰지 말아야할 때,
 */

// any를 사용하지 않은 예제 (오류)
// let u = true;
// u = "string" // 에러 : string은 boolean 형이 아님
// Math.round(u); // 에러 : boolean 파라미터는 number의 타입이 아님

// any를 사용한 예제
// any type을 사용시 형 확인을 비사용 가능
let v : any = true;
v = "string"; // any type이므로 에러 없음
Math.round(v); // any type이므로 에러 없음

// any는 타입 체크를 무력화 하는데 유용하지만, 타입스크립트가 타입 안정, 도구를 통한 자동완성을 제공 하지 못할 수 있음

// 타입 unknown
// unknown 은 any의 부분적인 타입 안정 형이다.
// 무엇이든 될 수 있되, 사용하기 전에 형 확인을 하라는 의미이다.
/** 
 * unknown과 any의 핵심 차이점
 * - unknown 은 사용전에 반드시 타입을 확인해야함
 * - unknown 타입의 타입 검증 없이 속성으로 접글 할 수 없음.
 * - unknown 타입으로 값이나 생성자를 호출 할 수 없음
*/

// 타입스크립트는 unknown의 적절한 타입 체크 없는 사용을 방지한다.
// 예제
let w : unknown = 1;
w = "string" // no error;
w = {
    runANonExistentMethod : () => {
        console.log("I think therefore I am");
    }
} as { runANonExistentMethod: () => void}

// 타입을 모를 때, 나오는 에러를 회피하는 법
// w.runANonExistentMethod(); // 에러 : 객체 타입이 unknown임
if(typeof w === 'object' && w !== null) {
    (w as { runANonExistentMethod: Function}).runANonExistentMethod();
}

// 형 변환을 여러번 할 지라도 캐스팅 해주는 것이 보안적으로, 안전한 형변환이 가능
/**
 * unknown의 사용 시점 :
 * - 외부 소스를 사용한 데이터로 작업할 때 (APIs, user input, etc.) 
 * - 타입 안정성을 유지하면서 유연함을 유지하고 싶을 때,
 * - 자바스크립트로부터 타입스크립트로 이주할 때 타입 안정성을 유지하는 방법
 */

// unknown을 통해 type narrowing를 사용한 type guard 예제
function processValue(value: unknown) {
    if(typeof value === 'string') {
        // value is now treated as string
        console.log(value.toUpperCase());
    } else if(Array.isArray(value)){
        // value is now treated as any[]
        console.log(value.length);
    }
}

// 타입 never
/**
 * never 타입은 절대 일어나지 않을 값을 의미하며
 * 무언가가 일어나지 않거나 일어날 일 없음을 가리킬 때 사용한다.
 * never 를 사용하는 일반적인 케이스 :
 * - 반환 값이 없는 함수
 * - 타입 확인 후 never를 넘기는 type gurad
 * - 판별된 유니언 내의 전체 포괄성 검사 사용때.
 */

// never의 동작 예제

// 1. never를 반환하는 함수
function throwError(message: string): never {
    throw new Error(message);
}

// 2. 판별된 유니언을 통한 전체 포괄성 검사
type Circle = {
    kind: 'circle',
    radius: number,
}
type Square = {
    kind: 'square',
    sideLength: number,
}
type Triangle = {
    kind: 'triangle',
    base: number,
    height: number,
}
type Shape = Circle | Square | Triangle;

function getArea(shape: Shape) : number {
    switch (shape.kind) {
        case 'circle':
            return Math.PI * shape.radius ** 2;
        case 'square':
            return shape.sideLength ** 2;
        // 5. 누락된 Triangle 케이스 추가
        case 'triangle':
            return 0.5 * shape.base * shape.height; 
        default:
            // 모든 케이스를 처리했으므로, 
            // 새로운 타입이 추가될 경우에만 여기서 컴파일 오류가 발생합니다.
            const _exhaustiveCheck: never = shape;
            return _exhaustiveCheck;
    }
}

// 3. 일반적인 never type
//let x : never = true; // boolean은 never가 될 수 없음
/**
 * never를 사용 해야 할 때 :
 * - 값을 반환하지 않는 함수
 * - 아무것도 일치하지 않는 type guard
 * - switch 문에서 철저한 타입 검사시
 * - 일반적인 타입이 정확히 불가능한 경우를 가리킬 시
 */

// 타입 undefined & null
/**
 * string과 number 같이 타입스크립트에서 undefined와 null이 각자의 타입을 나타냄
 * 다른 타입들처럼 기본적으로 할당 가능하나 타입스크립트에 의해 엄격한 null 체크로 변함
 * 
 * undefined와 null의 핵심점
 * - undefined는 변수가 선언되었으나 값이 할당 되지 않음을 의미
 * - null은 어떤 객체나 값도 할당되지 않았음을 명시적으로 표현
 * - 타입스크립트에서 각각 본인의 타입으로 표현됨
 * - strictNullChecks 활성화시, 명시적으로 이 값들을 다뤄야 함
 */

// 일반적인 사용
let y : undefined = undefined;
let z : null = null;

// 조건부 매개변수나 속성
// 조건부 매개변수 ( 묵시적으로 `string | undefined`)
function greet(name? : string) {
    return `Hello, ${name || 'stranger'}`;
}

// 인터페이스에서 조건부 속성
interface User {
    name: string;
    age?: number; // `number | undefined`와 같음
}

// null 병합과 옵셔널 체이닝
// null 병합 (??) - null이나 undefined이면 default로 사용
const input = null;
const value = input ?? 'default';

// 옵셔널 체이닝 (?.) - 중첩된 속성에 안전하게 접근
const user = { 
    name : 'Alice',
    address : {
        street : 323,
    }
};

const street = user?.address?.street;

// 중요 : tsconfig.file에 strictNullChecks를 활성화 해야 해당 타입들이 유용함
// any와 마찬가지로 null과 undefined는 자기자신만 할당 가능함
// strict null check를 활성화 하려면 tsconfig.json을 아래와 같이 변경
/**
 * {
 *  "compilerOptions" : {
 *     "strictNullChecks" : true,
 *  }
 * }
 */