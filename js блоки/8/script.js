{
function showName(){console.log('Кирилл Ершов');}
function sumTo100(){let sum=0;for(let i=1;i<=100;i++)sum+=i;console.log(sum);}
showName();sumTo100();
}
{
function cube(n){console.log(n**3);}
function sign(n){console.log(n>=0?'+++':'---');}
cube(3);sign(5);sign(-2);
}
{
function sum3(a,b,c){console.log(a+b+c);}
sum3(1,2,3);
function func(a,b,c){console.log(a+b+c);}
let param1=1,param2=2,param3=3;func(param1,param2,param3);
}
{
function squareDefault(n=5){console.log(n*n);}
squareDefault(2);squareDefault(3);squareDefault();
function sumDefault(a=0,b=0){console.log(a+b);}
sumDefault(2,3);sumDefault(3);sumDefault();
}
{
function cubeReturn(n){return n**3;}
let res=cubeReturn(3);console.log(res);
function sqrtReturn(n){return Math.sqrt(n);}
console.log(sqrtReturn(3)+sqrtReturn(4));
}
{
function sqrt(n){return Math.sqrt(n);}
function round(n){return Number(n.toFixed(3));}
console.log(round(sqrt(2)));
function sum(a,b,c){return a+b+c;}
let res=sum(sqrt(2),sqrt(3),sqrt(4));console.log(res);
res=round(sum(sqrt(2),sqrt(3),sqrt(4)));console.log(res);
}
{
function func(n){if(n<=0)return Math.abs(n);return n**2;}
console.log(func(3),func(10),func(-5));
function total(n){let sum=0;for(let i=1;i<=n;i++)sum+=i;return sum;}
console.log(total(5));
function divideUntilSmall(n){let count=0;while(n>=10){n/=2;count++;}return count;}
console.log(divideUntilSmall(100));
function multiplyOrSubtract(a,b){return a>0&&b>0?a*b:a-b;}
console.log(multiplyOrSubtract(3,4));
}
{
function allEven(arr){return arr.every(n=>n%2===0);}
function allDigitsOdd(n){return String(Math.abs(n)).split('').every(d=>Number(d)%2===1);}
function adjacentEqual(arr){return arr.some((n,i)=>i>0&&n===arr[i-1]);}
console.log(allEven([2,4,6]),allDigitsOdd(13579),adjacentEqual([1,2,2,3]));
}
{
function same(a,b){return a===b;}
function different(a,b){return a!==b;}
function sumAtLeast10(a,b){return a+b>=10;}
function nonNegative(n){return n>=0;}
console.log(same(2,2),different(2,3),sumAtLeast10(4,6),nonNegative(0));
}
{
function average(arr){return arr.length?arr.reduce((s,n)=>s+n,0)/arr.length:0;}
function ratioOfSums(arr1,arr2){let sum1=arr1.reduce((s,n)=>s+n,0);let sum2=arr2.reduce((s,n)=>s+n,0);return sum2?sum1/sum2:0;}
function product(arr){return arr.reduce((p,n)=>p*n,1);}
console.log(average([2,4,6]),ratioOfSums([1,2],[3,4]),product([2,3,4]));
}
{
function sumArray(arr){return arr.reduce((s,n)=>s+n,0);}
console.log(sumArray([1,2,3,4,5]));
function addZero(n){return n<=9?'0'+n:String(n);}
console.log(addZero(4),addZero(12));
function digitSum(n){return String(Math.abs(n)).split('').reduce((s,d)=>s+Number(d),0);}
console.log(digitSum(12345));
function isPrime(n){if(n<2)return false;for(let i=2;i<=Math.sqrt(n);i++)if(n%i===0)return false;return true;}
console.log(isPrime(13));
}
{
function divisors(n){let result=[];for(let i=1;i<=Math.abs(n);i++)if(n%i===0)result.push(i);return result;}
function commonDivisors(a,b){return divisors(a).filter(n=>b%n===0);}
function weekday(){return new Date().toLocaleDateString('ru-RU',{weekday:'long'});}
function weekdayOf(date){return new Date(date).toLocaleDateString('ru-RU',{weekday:'long'});}
function secondsToDays(s){return s/86400;}
function leap(y){return y%4===0&&(y%100!==0||y%400===0);}
console.log(divisors(12),commonDivisors(12,18),digitSum(12345),weekday(),weekdayOf('2025-01-01'),secondsToDays(172800),leap(2024),isPrime(13));
}

{
function outputThree(){return 3;}
function outputFive(){return 5;}
console.log(outputThree()+outputFive());
function sumAll(arr){let result=0;for(let value of arr)result+=value;return result;}
console.log(sumAll([1,2,3,4,5]));
let values=[1,2,3,4,5];function printSum(arr){console.log(sumAll(arr));}printSum(values);
function addZeroFixed(n){return n<=9?'0'+n:String(n);}
console.log(addZeroFixed(7),addZeroFixed(12));
function sumDigitsFixed(n){return String(n).split('').reduce((sum,digit)=>sum+Number(digit),0);}
console.log(sumDigitsFixed(12345));
function primeFixed(n){if(n<2)return false;for(let i=2;i<=Math.sqrt(n);i++)if(n%i===0)return false;return true;}
console.log(primeFixed(13));
}
