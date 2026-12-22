{
let [name,surname,department,position,salary]=['John','Smit','development','programmer',2000];
console.log(name,surname,department,position,salary);
function employeeData(){return ['John','Smit','development','programmer',2000];}
[name,surname,department,position,salary]=employeeData();
console.log(name,surname,department,position,salary);
let [, , department2,position2]=['John','Smit','development','programmer',2000];
console.log(department2,position2);
let [name2,surname2,...info]=['John','Smit','development','programmer',2000];
console.log(name2,surname2,info);
let [name3,surname3,department3,position3='trainee']=['John','Smit','development'];
console.log(name3,surname3,department3,position3);
let dateNow=new Date();let [monthNow=new Date().getMonth(),yearNow=new Date().getFullYear()]=[];
console.log(monthNow,yearNow);
}
{
let {color,width,height}={color:'red',width:400,height:500};
console.log(color,width,height);
let {color:c,width:w,height:h}={color:'red',width:400,height:500};
console.log(c,w,h);
let {color:colorDefault='black',width:widthDefault,height:heightDefault}={width:400,height:500};
console.log(colorDefault,widthDefault,heightDefault);
let {color:colorAlias='black',width:widthAlias,height:heightAlias}={width:400,height:500};
console.log(colorAlias,widthAlias,heightAlias);
}
{
function employee([name,surname,department,position='junior',salary]){return [name,surname,department,position,salary];}
console.log(employee(['John','Smit','development','programmer',2000]));
console.log(employee(['John','Smit','development']));
function hired(department,[name,surname],[year,month,day]){return {department,name,surname,year,month,day};}
console.log(hired('development',['John','Smit'],[2018,12,31]));
function options({color='black',width,height}){return [color,width,height];}
console.log(options({color:'red',width:400,height:500}));
console.log(options({width:400,height:500}));
}
