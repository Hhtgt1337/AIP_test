{
let arr=[1,2,3,4,5];
function func(a,b,c,d,e){return a+b+c+d+e;}
console.log(func(...arr));
}
{
function func(n1,n2,n3,n4,n5,n6,n7,n8){return(n1+n2+n3+n4)*(n5+n6+n7+n8);}
console.log(func(1,...[2,3,4],5,...[6],...[7,8]));
}
{
let arr=[8,3,12,-4,7];console.log(Math.min(...arr),Math.max(...arr));
}
{
let a=[1,2,3],b=[4,5,6];
console.log(['a',...a,'b','c',...b]);
console.log(['a',...a,...a,'b','c']);
let b2=[...a,4,5,6],b3=[...b2,7,8,9];
console.log(['a','b','c',...b2],[0,...b3],[...a]);
}
{
console.log([...('12345')]);
console.log(['a',...'12345']);
console.log([...('12345'),...('56789')]);
let arr1=['a','b','c'];console.log([...arr1,...'12345']);
}
{
let values=[2,4,6,8,10];console.log(...values);
}
