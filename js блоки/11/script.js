{
function test(a,b,c){console.log(a()+b()+c());}
test(()=>1,()=>2,()=>3);
function testSum(a,b,c){return a()+b()+c();}
function func1(){return 1;}
function func2(){return 2;}
function func3(){return 3;}
console.log(testSum(func1,func2,func3));
let expression1=function(){return 1;},expression2=function(){return 2;},expression3=function(){return 3;};
console.log(testSum(expression1,expression2,expression3));
}
{
function test(fn){console.log(fn(3));}
test(n=>n**3);
function func(n){return n**3;}
test(func);
let expression=function(n){return n**3;};
test(expression);
function add(a,b){return a+b;}
console.log(add(2,3));
}
{
function test(n,f1,f2){return f1(n)+f2(n);}
console.log(test(3,n=>n*n,n=>n**3));
}
{
function mapValues(arr,fn){return arr.map(fn);}
console.log(mapValues([1,2,3],n=>n**3));
}
{
function square(n){return n*n;}
function cube(n){return n**3;}
function calc(a,b){return square(a)+cube(b);}
console.log(calc(2,3));
}
{
function outer(){let n=1;function inner(){return n;}return inner();}
console.log(outer());
function outer2(a,b){function inner(){return a+b;}return inner();}
console.log(outer2(1,2));
function sameParameter(n){function inner(n){return n+1;}return inner(n);}
console.log(sameParameter(1));
function makeAdder(n){return m=>n+m;}
console.log(makeAdder(5)(3));
}
{
function sumNumbers(...nums){return nums.reduce((s,n)=>s+n,0);}
console.log(sumNumbers(1,2,3));
function squareAll(arr){return arr.map(n=>n*n);}
console.log(squareAll([1,2,3]));
function cubeAll(arr){return arr.map(n=>n**3);}
console.log(cubeAll([1,2,3]));
}
{
function greet(name){return 'Hello, '+name;}
console.log(greet('Kirill'));
function each(arr,fn){arr.forEach((value,index)=>fn(value,index));}
each([10,20,30],(value,index)=>console.log(index,value));
function elementValue(arr,index,fn){return fn(arr[index]);}
console.log(elementValue([4,5,6],1,n=>n*n));
}
{
function makeTable(rows){return rows.map(row=>'<tr>'+row.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('');}
console.log(makeTable([[1,2],[3,4]]));
}
