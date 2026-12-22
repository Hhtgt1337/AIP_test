{
console.log(2**10,Math.sqrt(245));
let arr=[4,2,5,19,13,0,10],sum=0;
for(let n of arr)sum+=n**3;
console.log(Math.sqrt(sum));
}
{
let n=Math.sqrt(379);
console.log(Math.round(n),Math.round(n*10)/10,Math.round(n*100)/100);
n=Math.sqrt(587);
console.log({floor:Math.floor(n),ceil:Math.ceil(n)});
}
{
let arr=[4,-2,5,19,-130,0,10];
console.log(Math.min(...arr),Math.max(...arr));
}
{
console.log(Math.floor(Math.random()*100)+1);
let arr=[];
for(let i=0;i<10;i++)arr.push(Math.floor(Math.random()*100)+1);
console.log(arr);
}
{
let a=17,b=42;
console.log(Math.abs(a-b));
}
{
console.log('js'.toUpperCase(),'JS'.toLowerCase());
}
{
let str='i study javascript';
console.log(str.substr(2,5),str.substr(8),str.substring(2,7),str.substring(8),str.slice(2,7),str.slice(8));
}
{
let str='https://code.mu/page.html';
console.log(str.startsWith('http://'),str.endsWith('.html'));
}
{
console.log('1-2-3-4-5'.replaceAll('-','.'));
}
{
console.log('1-2-3-4-5'.split('-'));
console.log('12345'.split(''));
console.log([1,2,3,4,5].join('-'));
}
{
let arr=[1,2,3];
console.log(arr[0]);
console.log(arr[arr.length-1]);
arr=[1,2,3];arr.push(4,5,6);console.log(arr);
arr=[1,2,3];arr.unshift(4,5,6);console.log(arr);
}
{
console.log([1,2,3,4,5].slice(0,3));
console.log([1,2,3,4,5].slice(-2));
}
{
let arr=[1,2,3,4,5];arr.splice(1,2);console.log(arr);
arr=[1,2,3,4,5];arr.splice(3,0,'a','b','c');console.log(arr);
arr=[1,2,3,4,5];arr.splice(1,0,'a','b');arr.splice(6,0,'c');arr.push('e');console.log(arr);
}
{
console.log([1,2,3,4,5].includes(3));
console.log(Object.keys({a:1,b:2,c:3}));
}
{
let num=12345,arr=String(num).split(''),sum=0;
for(let digit of arr)sum+=Number(digit);
console.log(sum);
num=12345;arr=String(num).split('');sum=0;
for(let digit of arr)sum+=Number(digit);
console.log(sum);
num=12345;arr=String(num).split('');sum=0;
for(let digit of arr)sum+=Number(digit);
console.log(sum);
num=12345;arr=String(num).split('');sum='';
for(let digit of arr)sum+=Number(digit);
console.log(sum);
num=12345;arr=String(num).split('');let prod=1;
for(let digit of arr)prod*=Number(digit);
console.log(prod);
}
