{
function func(){return 'hello';}
console.log(func(),func.toString());
func=123;console.log(func);
}
{
function func1(){return 3;}
let func2=func1;
console.log(func1()+func2());
}
{
let func1=function(){return 1;};
let func2=function(){return 2;};
console.log(func1()+func2());
}
{
function declared(){return 'declaration';}
let expression=function(){return 'expression';};
console.log(declared(),expression());
console.log('Function Declaration','Function Expression','Function Expression','Function Expression','Function Expression','Function Expression','Function Expression','Function Expression');
console.log('Function Expression','Function Expression','Function Expression','Function Declaration');
console.log('Function Expression','Function Expression','Function Expression','Function Expression','Function Expression');
let funcs=[()=>1,()=>2,()=>3];
console.log(funcs[2](),funcs[0]()+funcs[1]()+funcs[2]());
for(let fn of funcs)console.log(fn());
let obj={one:()=>1,two:()=>2,three:()=>3};
console.log(obj.one()+obj.two()+obj.three());
for(let fn of Object.values(obj))console.log(fn());
let operations={sum:a=>a.reduce((s,n)=>s+n,0),squares:a=>a.reduce((s,n)=>s+n*n,0),cubes:a=>a.reduce((s,n)=>s+n**3,0)};
console.log(operations.sum([1,2,3]),operations.squares([1,2,3]),operations.cubes([1,2,3]));
}
