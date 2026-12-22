{
let arr=[1,2,3,4,5];
function printAt(a,i=0){if(i>=a.length)return;console.log(a[i]);printAt(a,i+1);}
printAt(arr);
}
{
let arr=[1,2,3,4,5];
function squaresSum(a,i=0){if(i>=a.length)return 0;return a[i]**2+squaresSum(a,i+1);}
console.log(squaresSum(arr));
}
{
let obj={a:1,b:{c:2,d:3,e:4},f:{g:5,j:6,k:{l:7,m:{n:8,o:9}}}};
function flattenValues(value,result=[]){if(value&&typeof value==='object')for(let item of Object.values(value))flattenValues(item,result);else result.push(value);return result;}
console.log(flattenValues(obj));
let nested=[1,[2,[3,4]],[5,6]];
function flatten(a){return a.reduce((out,item)=>out.concat(Array.isArray(item)?flatten(item):item),[]);}
console.log(flatten(nested));
}
{
let obj={a:1,b:{c:2,d:3,e:4},f:{g:5,j:6,k:{l:7,m:{n:8,o:9}}}};
function sumObject(value){if(value&&typeof value==='object')return Object.values(value).reduce((sum,item)=>sum+sumObject(item),0);return typeof value==='number'?value:0;}
console.log(sumObject(obj));
let chars=['a',['b','c','d'],['e','f',['g',['j','k']]]];
console.log(flatten(chars).join(''));
}
{
let arr=[1,[2,7,8],[3,4],[5,[6,7]]];
function squareNested(value){if(Array.isArray(value))return value.map(squareNested);return value*value;}
console.log(squareNested(arr));
}
