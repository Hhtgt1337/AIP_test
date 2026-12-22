{
let num=1;
function func(){console.log(num);}
func();num=2;func();
}
{
function local(){let num=5;return num;}
console.log(local());
}
{
let num=1;
function change(){num=2;}
change();console.log(num);
num=1;
function shadow(){let num=2;}
shadow();console.log(num);
}
{
let num=1;
function update(){num=2;}
update();console.log(num);
function noUpdate(){let num=3;}
noUpdate();console.log(num);
num=1;function increment(){num++;}
increment();increment();increment();console.log(num);
}
{
function show(localNum){console.log(localNum);}
let num=1;show(num);num=2;show(num);
function assign(localNum){localNum=2;}
num=1;assign(num);console.log(num);
function changeGlobal(localNum){num=2;}
num=1;changeGlobal(num);console.log(num);
}
{
function localAssign(num){num=2;}
let num=1;localAssign(num);console.log(num);
function globalAssign(){num=2;}
num=1;globalAssign();console.log(num);
function scoped(){let num=2;}
num=1;scoped();console.log(num);
}
{
let obj={a:1,b:2,c:3};
function mutate(o){o.a='!';}
mutate(obj);console.log(obj);
obj={a:1,b:2,c:3};
function replace(v){v='!';}
replace(obj.a);console.log(obj);
let arr=[1,2,3];
function splice(a){a.splice(1,1);}
splice(arr);console.log(arr);
arr=[1,2,3];
function sliceOnly(a){a.slice(1,1);}
sliceOnly(arr);console.log(arr);
arr=[1,2,3];
function alias(a){let b=a;b[0]='!';}
alias(arr);console.log(arr);
}
