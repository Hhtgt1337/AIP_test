{
let arr=[['a','b','c'],['d','e','f'],['g','h','i'],['j','k','l']];
console.log(arr[3][2],arr[1][1],arr[2][0],arr[0][0]);
let nums=[[1,2],[3,4],[5,6]];
console.log(nums[0][0]+nums[0][1]+nums[1][0]+nums[1][1]+nums[2][0]+nums[2][1]);
}
{
let arr=[[[1,2],[3,4]],[[5,6],[7,8]]];
let sum=0;
for(let plane of arr)for(let row of plane)for(let n of row)sum+=n;
console.log(sum);
}
{
let arr=[[1,2,3,[4,5,[6,7]]],[8,[9,10]]];
console.log(arr[0][0]+arr[0][1]+arr[0][2]+arr[0][3][0]+arr[0][3][1]+arr[0][3][2][0]+arr[0][3][2][1]+arr[1][0]+arr[1][1][0]+arr[1][1][1]);
}
{
let arr=[[1,2,3],[4,5],[6]];
let sum=0;
for(let row of arr)for(let n of row)sum+=n;
console.log(sum);
let cube=[[[1,2],[3,4]],[[5,6],[7,8]]];
sum=0;
for(let plane of cube)for(let row of plane)for(let n of row)sum+=n;
console.log(sum);
}
{
let arr=[[1,2,3],[4,5],[6]],sum=0;
for(let i=0;i<arr.length;i++)for(let j=0;j<arr[i].length;j++)sum+=arr[i][j];
console.log(sum);
let cube=[[[1,2],[3,4]],[[5,6],[7,8]]];
sum=0;
for(let i=0;i<cube.length;i++)for(let j=0;j<cube[i].length;j++)for(let k=0;k<cube[i][j].length;k++)sum+=cube[i][j][k];
console.log(sum);
}
{
let arr=[];
for(let i=0;i<3;i++){arr[i]=[];for(let j=1;j<=5;j++)arr[i].push(j);}
console.log(arr);
arr=[];
for(let i=0;i<3;i++){arr[i]=[];for(let j=0;j<4;j++)arr[i].push('x');}
console.log(arr);
arr=[];
for(let i=0;i<3;i++){arr[i]=[];for(let j=0;j<2;j++){arr[i][j]=[];for(let k=1;k<=5;k++)arr[i][j].push(k);}}
console.log(arr);
}
{
let make=()=>{let a=[];for(let i=0;i<3;i++){a[i]=[];for(let j=1;j<=5;j++)a[i].push(j);}return a;};
for(let i=0;i<6;i++)console.log(make());
}
{
let arr=[];
for(let i=0;i<4;i++){arr[i]=[];for(let j=1;j<=2;j++)arr[i].push(i*2+j);}
console.log(arr);
arr=[];
for(let i=0;i<4;i++){arr[i]=[];for(let j=1;j<=3;j++)arr[i].push(i*6+j*2);}
console.log(arr);
arr=[];
let n=1;
for(let i=0;i<2;i++){arr[i]=[];for(let j=0;j<2;j++){arr[i][j]=[];for(let k=0;k<2;k++)arr[i][j].push(n++);}}
console.log(arr);
arr=[];
n=1;
for(let i=0;i<3;i++){arr[i]=[];for(let j=0;j<3;j++)arr[i][j]=n++;}
console.log(arr);
}
{
let arr=[];
for(let i=1;i<=3;i++){arr[i]=[];for(let j=1;j<=3;j++)arr[i][j]=i*10+j;}
let sum=0;
for(let row of arr)if(row)for(let val of row)if(val)sum+=val;
console.log(sum);
let obj={1:{1:{1:111,2:112,3:113},2:{1:121,2:122,3:123}},2:{1:{1:211,2:212,3:213},2:{1:221,2:222,3:223}},3:{1:{1:311,2:312,3:313},2:{1:321,2:322,3:323}}};
sum=0;
for(let a of Object.values(obj))for(let b of Object.values(a))for(let c of Object.values(b))sum+=c;
console.log(sum);
}
{
let students={group1:['name11','name12','name13'],group2:['name21','name22','name23'],group3:['name31','name32','name33']};
console.log(students.group3[0]);
let data={1:['data11','data12','data13'],2:['data21','data22','data23'],3:['data31','data32','data33'],4:['data41','data42','data43']};
for(let row of Object.values(data))for(let val of row)console.log(val);
let data2=[{1:'data11',2:'data12',3:'data13'},{1:'data21',2:'data22',3:'data33'},{1:'data31',2:'data32',3:'data33'}];
for(let row of data2)for(let val of Object.values(row))console.log(val);
let data3=[{1:['data111','data112','data113'],2:['data121','data122','data123']},{1:['data211','data212','data213'],2:['data221','data222','data223']},{1:['data411','data412','data413'],2:['data421','data422','data423']}];
for(let row of data3)for(let group of Object.values(row))for(let val of group)console.log(val);
}
{
let employees=[{name:'name1',salary:300},{name:'name2',salary:400},{name:'name3',salary:500}];
for(let e of employees)console.log(e.name+' - '+e.salary);
console.log(employees.reduce((s,e)=>s+e.salary,0));
employees=[{name:'name1',salary:300,age:28},{name:'name2',salary:400,age:29},{name:'name3',salary:500,age:30},{name:'name4',salary:600,age:31},{name:'name5',salary:700,age:32}];
console.log(employees.filter(e=>e.age>=30).reduce((s,e)=>s+e.salary,0));
}
{
let affairs={'2018':{11:{29:['name111','name112','name113'],30:['name121','name122','name123']},12:{30:['name211','name212','name213'],31:['name221','name222','name223']}},'2019':{12:{29:['name311','name312','name313'],30:['name321','name322','name323'],31:['name331','name332','name333']}}};
let year='2019',month=12,day=30;
console.log(affairs[year][month][day]);
let obj={key1:{key2:'12',key3:'13'},key2:{key4:'24',key5:'25'}};
let key1='key2',key2='key4';
console.log(obj[key1][key2],obj[key1][key2],obj[key1][key2],obj[key1][key2]);
let employees=[{name:'name1',salary:300,age:28},{name:'name2',salary:400,age:29},{name:'name3',salary:500,age:30}];
employees.push({name:'name4',salary:600,age:31});
console.log(employees);
let affairs2={'2019-12-28':['data11','data12','data13'],'2019-12-29':['data21','data22','data23'],'2019-12-30':['data31','data32','data33']};
affairs2['2019-12-29'].push('data24');
affairs2['2019-12-31']=['data41','data42'];
console.log(affairs2);
let students={group1:{subgroup11:['student111','student112','student113'],subgroup12:['student121','student122','student123']},group2:{subgroup21:['student211','student212','student213'],subgroup22:['student221','student222','student223']},group3:{subgroup31:['student311','student312','student313'],subgroup32:['student321','student322','student323']}};
students.group1.subgroup11.push('student114');
students.group1.subgroup13=[];
students.group4={subgroup41:['student411','student412']};
console.log(students);
}

{
let fill=[];
for(let i=0;i<3;i++){fill[i]=[];for(let j=0;j<3;j++)fill[i][j]=i*3+j+1;}
console.log(fill);
fill=[];let k=1;
for(let i=0;i<3;i++){fill[i]=[];for(let j=0;j<3;j++)fill[i][j]=k++;}
console.log(fill);
fill=[];
for(let i=0;i<3;i++){fill[i]=[];for(let j=0;j<3;j++)fill[i][j]=i*3+j+1;}
console.log(fill);
fill=[];
for(let i=0;i<3;i++){fill[i]=[];for(let j=0;j<3;j++)fill[i][j]=i*3+j+1;}
console.log(fill);
fill=[];
for(let i=0;i<3;i++){fill[i]=[];for(let j=0;j<3;j++)fill[i][j]=i*3+j+1;}
console.log(fill);
}
