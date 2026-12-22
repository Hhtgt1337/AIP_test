{
let arr=[1,4,9,16];console.log(arr.map(Math.sqrt));
console.log(['a','b','c'].map(s=>s+'!'));
console.log(['abc','def'].map(s=>s.split('').reverse().join('')));
console.log(['123','456','789'].map(s=>s.split('').map(Number)));
console.log([2,4,6].map((n,i)=>n*i));
}
{
let sum=0;[1,2,3,4].forEach(n=>sum+=n*n);console.log(sum);
}
{
let nums=[-5,-2,0,3,7,12];
console.log(nums.filter(n=>n>0));
console.log(nums.filter(n=>n<0));
console.log(nums.filter(n=>n>0&&n<10));
console.log(['small','longer','javascript'].filter(s=>s.length>5));
console.log(nums.filter((n,i)=>n*i<30));
console.log([1,2,[3,4],5,[6,7]].filter(n=>!Array.isArray(n)));
}
{
let nums=[1,2,3,4];console.log(nums.every(n=>n>0),nums.every((n,i)=>n*i<30));
console.log(nums.some(n=>n>0),nums.some((n,i)=>n*i>30));
console.log(nums.find(n=>n>2),nums.findIndex(n=>n>2));
console.log(nums.reduce((sum,n)=>sum+n,0));
}
