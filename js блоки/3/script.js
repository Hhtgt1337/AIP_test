let obj = {
	1: 'Понедельник',
	2: 'Вторник',
	3: 'Среда',
	4: 'Четверг',
	5: 'Пятница',
	6: 'Суббота',
	7: 'Воскресенье'
};
console.log(obj[1]);
console.log(obj[2]);
console.log(obj[3]);
console.log(obj[4]);
console.log(obj[5]);
console.log(obj[6]);
console.log(obj[7]);
console.log(obj);

let months = {
	1: 'Январь',
	2: 'Февраль',
	3: 'Март',
	4: 'Апрель',
	5: 'Май',
	6: 'Июнь',
	7: 'Июль',
	8: 'Август',
	9: 'Сентябрь',
	10: 'Октябрь',
	11: 'Ноябрь',
	12: 'Декабрь'
};
console.log(months);

let user = {
	name: 'Иван',
	surname: 'Иванов',
	patronymic: 'Иванович'
};
console.log(user.surname + ' ' + user.name + ' ' + user.patronymic);

let d = new Date();
let date = {
	year: d.getFullYear(),
	month: d.getMonth() + 1,
	day: d.getDate()
};
console.log(date.year + '-' + date.month + '-' + date.day);

let obj2 = {
	'1a': 1,
	'b2': 2,
	'c-c': 3,
	'd 4': 4,
	'e5': 5
};
console.log(obj2['1a']);
console.log(obj2.b2);
console.log(obj2['c-c']);
console.log(obj2['d 4']);
console.log(obj2.e5);

let obj3 = {x: 1, y: 2, z: 3};
obj3.x = obj3.x ** 2;
obj3.y = obj3.y ** 2;
obj3.z = obj3.z ** 2;
console.log(obj3);

let obj4 = {};
obj4.a = 1;
obj4.b = 2;
obj4.c = 3;
console.log(obj4);

let obj5 = {b: 2, a: 1, c: 3};
console.log(obj5);

let obj6 = {x: 1, y: 2, z: 3};
console.log(Object.keys(obj6));
console.log(Object.keys(obj6).length);

let key = 'x';
console.log(obj6[key]);
console.log(obj6['x']);
let key1 = 'x';
console.log(obj6[key1]);
let prop = 'x';
console.log(obj6[prop]);

let key2 = 'x';
let obj7 = {[key2]: 1, y: 2, z: 3};
console.log(obj7);
let key3 = 'x';
let key4 = 'y';
let key5 = 'z';
let obj8 = {[key3]: 1, [key4]: 2, [key5]: 3};
console.log(obj8);

let obj9 = {x: 1, y: 2, z: 3};
console.log('x' in obj9);
console.log('w' in obj9);
delete obj9.x;
console.log('x' in obj9);
console.log(obj9);

console.log(typeof {x: 1});
console.log(typeof {});
console.log(typeof obj9);
console.log(typeof obj9.y);
let arr5 = [1, 2, 3];
console.log(typeof arr5);
console.log(typeof arr5[1]);
console.log(Array.isArray([1, 2, 3]));
console.log(Array.isArray({x: 1}));

let test = {x: 1, y: 2, z: 3};
console.log(test);
console.log(test.x);
console.log(typeof test);
console.log(typeof test.x);

let arr1 = [1, 2, 3];
let arr2 = arr1;
arr1[0] = 'a';
console.log(arr2);
arr2[1] = 'b';
console.log(arr1);
arr1[0] = 'a';
arr2[0] = 'b';
console.log(arr2);

const arr3 = ['a', 'b', 'c'];
arr3[1] = '!';
console.log(arr3);
try {
	arr3 = [1, 2, 3];
} catch (e) {
	console.log(e.name);
}

const arr4 = [1, 2, 3, 4, 5];
const res = arr4[1] + arr4[2];
console.log(res);

let obj10 = {x: 1, y: 2, z: 3};
console.log(obj10['x']);
let key6 = 'x';
console.log(obj10[key6]);
console.log(obj10.x + obj10.y + obj10.z);
console.log(Object.keys(obj10).length);
