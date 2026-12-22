{
function average(...numbers){return numbers.length?numbers.reduce((sum,n)=>sum+n,0)/numbers.length:0;}
console.log(average(1,2,3,4,5),average(10,20));
}
