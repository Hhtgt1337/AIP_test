{
let now=new Date();
console.log(now.getDate(),now.getMonth()+1,now.getFullYear());
let pad=n=>String(n).padStart(2,'0');
console.log(pad(now.getHours())+':'+pad(now.getMinutes())+':'+pad(now.getSeconds())+' '+pad(now.getDate())+'.'+pad(now.getMonth()+1)+'.'+now.getFullYear());
let iso='2025-03-08';let [year,month,day]=iso.split('-');console.log(day+'.'+month+'.'+year);
console.log(now.getDay(),now.getDay()===0||now.getDay()===6,((7-now.getDay())%7)||7);
let months=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];console.log(months[now.getMonth()]);
console.log(new Date(2000,8,1).toLocaleDateString('ru-RU',{weekday:'long'}));
console.log(new Date(2025,0,1).getTime());
let d1=new Date(1988,2,1),d2=new Date(2000,0,10),dayMs=86400000;console.log((d2-d1)/dayMs);
let birthday=new Date(2000,8,1);console.log((now-birthday)/(30.4375*dayMs));
d1=new Date(2000,8,1);d2=new Date(2010,1,15);console.log(d2-d1,(d2-d1)/dayMs,(d2.getFullYear()-d1.getFullYear())*12+d2.getMonth()-d1.getMonth(),(d2-d1)/(365.2425*dayMs));
}
{
let dates=[[2018,1,35],[2018,15,1],[2018,3,31],[2018,1,31],[2018,12,33],[2018,33,33],[2018,5,0],[2018,0,0],[2018,-12,-33],[2018,0,1,23,0,60],[2018,0,1,23,60,0],[2018,0,1,100,100,100]];
for(let args of dates)console.log(new Date(...args));
}
{
function lastDay(year,month){return new Date(year,month+1,0).getDate();}
console.log(lastDay(2025,4),new Date(2025,4,lastDay(2025,4)).getDay());
function isLeap(year){return year%4===0&&(year%100!==0||year%400===0);}
function checkDate(year,month,day){let d=new Date(year,month,day);return d.getFullYear()===year&&d.getMonth()===month&&d.getDate()===day;}
console.log(isLeap(2024),isLeap(2025),checkDate(2025,0,31),checkDate(2025,0,32));
}
{
let now=new Date(),year=now.getFullYear();
console.log(new Date(year,11,31).toLocaleDateString('ru-RU',{weekday:'long'}));
let prevMonth=new Date(year,now.getMonth()-1,now.getDate());
console.log(prevMonth.toLocaleDateString('ru-RU',{weekday:'long'}));
console.log(new Date(year+1,11,31).toLocaleDateString('ru-RU',{weekday:'long'}),new Date(year+1,now.getMonth(),now.getDate()).toLocaleDateString('ru-RU',{weekday:'long'}),new Date(year-1,now.getMonth(),now.getDate()).toLocaleDateString('ru-RU',{weekday:'long'}));
console.log((new Date(year,8,10)-new Date(year,0,1))/86400000,(new Date(year,now.getMonth()+1,10)-new Date(year,now.getMonth(),20))/86400000);
let yesterdayNoon=new Date(year,now.getMonth(),now.getDate()-1,12);
console.log((now-yesterdayNoon)/3600000);
let start=new Date(year,now.getMonth(),now.getDate());let end=new Date(year,now.getMonth(),now.getDate()+1);
console.log((now-start)/3600000,(end-now)/3600000);
let weekendCount=0;for(let y=2000;y<=year;y++){let day=new Date(y,0,1).getDay();if(day===0||day===6)weekendCount++;}console.log(weekendCount);
}
{
let now=new Date(),start=new Date(now.getFullYear(),now.getMonth(),now.getDate()),end=new Date(now.getFullYear()+1,0,1);
console.log((now-start)/1000,(end-now)/1000,Math.ceil((end-now)/86400000));
let friday13=0;for(let m=0;m<12;m++)if(new Date(now.getFullYear(),m,13).getDay()===5)friday13++;
console.log(friday13,new Date(now.getFullYear(),now.getMonth()-3,1).getFullYear());
console.log(new Date(now.getFullYear(),now.getMonth()+1,0).toLocaleDateString('ru-RU',{weekday:'long'}));
let leap=now.getFullYear();while(!(leap%4===0&&(leap%100!==0||leap%400===0)))leap++;console.log(leap);
let previous=now.getFullYear()-1;while(!(previous%4===0&&(previous%100!==0||previous%400===0)))previous--;
let next=now.getFullYear()+1;while(!(next%4===0&&(next%100!==0||next%400===0)))next++;
console.log(previous,next);
}
{
let date1='2020-11-30',date2='2020-12-01';console.log(date1<date2?date2:date1);
let md1='09-21',md2='09-23';console.log(md1<md2?md2:md1);
function zodiac(month,day){let signs=[['Козерог',1,19],['Водолей',2,18],['Рыбы',3,20],['Овен',4,19],['Телец',5,20],['Близнецы',6,20],['Рак',7,22],['Лев',8,22],['Дева',9,22],['Весы',10,22],['Скорпион',11,21],['Стрелец',12,21]];let i=month-1;if(day>signs[i][2])return signs[(i+1)%12][0];return signs[i][0];}
console.log(zodiac(9,21));
let now=new Date(),noon=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12),middle=new Date(now.getFullYear(),now.getMonth(),15);
console.log(now>=noon,now>=middle);
}
