{
(()=>console.log('!'))();
console.log('function expression requires a name or parentheses');
}
{
let result=(()=> '!')();
console.log(result);
let fn=()=> '!';console.log(fn.toString());
}
{
let result=(()=>1)()+(()=>2)();
console.log(result);
}
{
let first=(()=> '!')();
let second=(()=> '!')();
let third=(()=> '!');console.log(first,second,typeof third,third());
}
{
((a,b)=>console.log(a+b))(1,2);
}
{
(()=>()=>()=>console.log('!'))()()();
console.log(((a)=>(b)=>a+b)(1)(2));
console.log(((a)=>(b)=>(c)=>a+b+c)(1)(2)(3));
}
{
let value='str';
(()=>console.log(1))();
console.log(value);
}
{
function createCounter(){let n=0;return function(){return ++n;};}
let c=createCounter();console.log(c(),c(),c(),c(),c(),c(),c());
}
