// 타입스크립트 배열

/**
 * 배열형을 정하기 위한 문법이 있음
 * 배열에 대한 자세한 정보는 자바스크립트 배열에서 확인
 */

const names : string[] = [];
names.push("Dylan"); // no error;
// names.push(3); // 숫자는 문자열형의 파라미터에 할당 불가능
 
// Readonly
/**
 * readonly는 배열의 변화를 방지하는 예약어이다.
 */

{
    const names: readonly string[] = ["Dylan"];
    // names.push("Jack"); // readonly string[]에 push할 수 없음
}

// 타입 추론
const numbers =[1,2,3] // numberp[]로 추론
numbers.push(4) // 에러 없음

//numbers.push("2") // 에러, 문자열은 숫자 매개변수가 될 수 없음
let head: number = numbers[0] as number;// 에러 없음