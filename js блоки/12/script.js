{
function createCounter(){let n=0;return function(){return ++n;};}
let count=createCounter();console.log(count(),count(),count());
function countdown(){let n=10;return function(){if(n>0)n--;console.log(n);if(n===0)return 'finish';};}
let down=countdown();for(let i=0;i<12;i++)console.log(down());
}
{
function func(){let n=0;return function(){console.log(n++);};}
let a=func(),b=func();a();b();a();
let test=func;test()();test()();test()();
}
{
function makeCounter(){let n=0;return function(){console.log(n++);};}
let c1=makeCounter(),c2=makeCounter();c1();c2();c1();c2();
}
{
function cycleCounter(){let n=0;return function(){console.log(n);n=(n+1)%6;};}
let count=cycleCounter();for(let i=0;i<8;i++)count();
}
