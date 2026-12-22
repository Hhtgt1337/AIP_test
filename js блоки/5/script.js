for (let i = 1; i <= 100; i++) {
	console.log(i);
}
for (let i = 11; i <= 33; i++) {
	console.log(i);
}
for (let i = 0; i <= 100; i += 2) {
	console.log(i);
}
for (let i = 1; i <= 99; i += 2) {
	console.log(i);
}
for (let i = 100; i >= 0; i--) {
	console.log(i);
}

let i = 1;
while (i <= 100) {
	console.log(i);
	i++;
}
i = 11;
while (i <= 33) {
	console.log(i);
	i++;
}
i = 100;
while (i >= 1) {
	console.log(i);
	i--;
}
let n = 1;
let count = 0;
while (n <= 1000) {
	n *= 3;
	count++;
}
console.log(n);
console.log(count);

let arr = ['a', 'b', 'c', 'd', 'e'];
for (let elem of arr) {
	console.log(elem);
}
let obj = {x: 1, y: 2, z: 3};
for (let key in obj) {
	console.log(key);
}
for (let key in obj) {
	console.log(obj[key]);
}

arr = ['a', 'b', 'c', 'd', 'e'];
for (let i = 0; i < arr.length; i++) {
	console.log(arr[i]);
}
for (let i = 1; i < arr.length - 1; i++) {
	console.log(arr[i]);
}
for (let i = arr.length - 1; i >= 0; i--) {
	console.log(arr[i]);
}

arr = [2, 5, 9, 15, 1, 4];
for (let elem of arr) {
	if (elem > 3 && elem < 10) {
		console.log(elem);
	}
}
obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
for (let key in obj) {
	if (obj[key] % 2 != 0) {
		console.log(obj[key]);
	}
}

arr = [2, 5, 9, 3, 1, 4];
let sum = 0;
for (let elem of arr) {
	sum += elem;
}
console.log(sum);
sum = 0;
for (let elem of arr) {
	if (elem % 2 == 0) {
		sum += elem;
	}
}
console.log(sum);
sum = 0;
for (let elem of arr) {
	sum += elem ** 2;
}
console.log(sum);
let res = 1;
for (let elem of arr) {
	res *= elem;
}
console.log(res);

sum = 0;
for (let i = 2; i <= 100; i += 2) {
	sum += i;
}
console.log(sum);
sum = 0;
for (let i = 1; i <= 99; i += 2) {
	sum += i;
}
console.log(sum);
res = 1;
for (let i = 1; i <= 20; i++) {
	res *= i;
}
console.log(res);

let s = '';
for (let i = 1; i <= 5; i++) {
	s += '-';
}
console.log(s);
s = '';
for (let i = 1; i <= 9; i++) {
	s += i;
}
console.log(s);
s = '';
for (let i = 9; i >= 1; i--) {
	s += i;
}
console.log(s);
s = '';
for (let i = 1; i <= 9; i++) {
	s += '-' + i;
}
s += '-';
console.log(s);

for (let i = 10; i <= 1000; i++) {
	console.log(String(i)[0]);
}
for (let i = 10; i <= 1000; i++) {
	console.log(Number(String(i)[0]) + Number(String(i)[1]));
}
for (let i = 10; i <= 1000; i++) {
	if (String(i)[0] == '1') {
		console.log(i);
	}
}
for (let i = 10; i <= 1000; i++) {
	if (Number(String(i)[0]) + Number(String(i)[1]) == 5) {
		console.log(i);
	}
}

let s2 = '';
for (let i = 1; i <= 9; i++) {
	for (let j = 1; j <= 3; j++) {
		s2 += i;
	}
}
console.log(s2);
s2 = '';
for (let i = 1; i <= 3; i++) {
	for (let j = 1; j <= 3; j++) {
		s2 += '' + i + j + ' ';
	}
}
console.log(s2);

arr = [1, 2, 0, 4, 5];
for (let elem of arr) {
	if (elem == 0) {
		break;
	}
	console.log(elem);
}
arr = [1, 2, 3, -1, 5];
sum = 0;
for (let elem of arr) {
	if (elem < 0) {
		break;
	}
	sum += elem;
}
console.log(sum);
arr = [1, 2, 3, 4, 3];
for (let i = 0; i < arr.length; i++) {
	if (arr[i] == 3) {
		console.log(i);
		break;
	}
}
sum = 0;
count = 0;
for (let i = 1; sum <= 100; i++) {
	sum += i;
	count++;
}
console.log(count);

for (let i = 1; i <= 100; i++) {
	if (i % 2 != 0) {
		continue;
	}
	console.log(i);
}

arr = ['a', 'b', 'c', 'd', 'e'];
let flag = false;
for (let elem of arr) {
	if (elem == 'c') {
		flag = true;
		break;
	}
}
if (flag) {
	console.log('+++');
} else {
	console.log('---');
}
n = 17;
flag = true;
for (let i = 2; i < n; i++) {
	if (n % i == 0) {
		flag = false;
		break;
	}
}
if (flag && n > 1) {
	console.log('простое');
} else {
	console.log('не простое');
}

arr = [];
for (let i = 1; i <= 10; i++) {
	arr.push(i);
}
console.log(arr);
arr = [];
for (let i = 1; i <= 10; i++) {
	arr.push('x');
}
console.log(arr);
arr = [-2, -1, 0, 1, 2, 3];
let arr2 = [];
for (let elem of arr) {
	if (elem > 0) {
		arr2.push(elem);
	}
}
console.log(arr2);

arr = [1, 2, 3];
for (let i = 0; i < arr.length; i++) {
	arr[i] = arr[i] ** 2;
}
console.log(arr);
arr = [1, 2, 3];
for (let i = 0; i < arr.length; i++) {
	arr[i] = arr[i] - 1;
}
console.log(arr);
arr = [1, 2, 3];
for (let i = 0; i < arr.length; i++) {
	arr[i] = arr[i] + 10;
}
console.log(arr);

let arr3 = ['a', 'b', 'c', 'd', 'e'];
let arr4 = [1, 2, 3, 4, 5];
let obj2 = {};
for (let i = 0; i < arr3.length; i++) {
	obj2[arr3[i]] = arr4[i];
}
console.log(obj2);
obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
let obj3 = {};
for (let key in obj) {
	if (obj[key] % 2 == 0) {
		obj3[key] = obj[key];
	}
}
console.log(obj3);
let obj4 = {};
for (let key in obj) {
	obj4[obj[key]] = key;
}
console.log(obj4);

obj = {x: 1, y: 2, z: 3};
for (let key in obj) {
	obj[key] = obj[key] ** 2;
}
console.log(obj);
obj = {x: 1, y: 2, z: 3};
for (let key in obj) {
	obj[key] = obj[key] + 1;
}
console.log(obj);

for (let i = 1; i <= 100; i++) {
	console.log(i);
}
for (let i = 100; i >= 1; i--) {
	console.log(i);
}
for (let i = 2; i <= 100; i += 2) {
	console.log(i);
}
arr = [];
for (let i = 1; i <= 10; i++) {
	arr.push('x');
}
console.log(arr);
arr = [];
for (let i = 1; i <= 10; i++) {
	arr.push(i);
}
console.log(arr);
arr = [5, -2, 12, 3, 8];
for (let elem of arr) {
	if (elem > 0 && elem < 10) {
		console.log(elem);
	}
}
arr = [1, 2, 3, 4, 5];
flag = false;
for (let elem of arr) {
	if (elem == 5) {
		flag = true;
		break;
	}
}
console.log(flag);
sum = 0;
for (let elem of arr) {
	sum += elem;
}
console.log(sum);
sum = 0;
for (let elem of arr) {
	sum += elem ** 2;
}
console.log(sum);
sum = 0;
for (let elem of arr) {
	sum += elem;
}
console.log(sum / arr.length);
n = 5;
res = 1;
for (let i = 1; i <= n; i++) {
	res *= i;
}
console.log(res);
arr = [];
for (let i = 10; i >= 1; i--) {
	arr.push(i);
}
console.log(arr);
arr = [-1, 2, -3, 4];
sum = 0;
for (let elem of arr) {
	if (elem > 0) {
		sum += elem;
	}
}
console.log(sum);
arr = [10, 20, 30, 50, 235, 3000];
for (let elem of arr) {
	let first = String(elem)[0];
	if (first == '1' || first == '2' || first == '5') {
		console.log(elem);
	}
}
arr = [1, 2, 3, 4, 5];
for (let i = arr.length - 1; i >= 0; i--) {
	console.log(arr[i]);
}
arr = [0, 2, 3, 4, 5];
for (let i = 0; i < arr.length; i++) {
	if (arr[i] == i) {
		console.log(arr[i]);
	}
}
arr = [1, 2, 3];
for (let i = 0; i < arr.length; i++) {
	document.write(arr[i] + '<br>');
}
for (let i = 0; i < arr.length; i++) {
	document.write('<p>' + arr[i] + '</p>');
}

let days = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
for (let i = 0; i < days.length; i++) {
	if (i >= 5) {
		document.write('<b>' + days[i] + '</b><br>');
	} else {
		document.write(days[i] + '<br>');
	}
}
let day = 2;
for (let i = 0; i < days.length; i++) {
	if (i == day) {
		document.write('<i>' + days[i] + '</i><br>');
	} else {
		document.write(days[i] + '<br>');
	}
}

let workers = {
	employee1: 100,
	employee2: 200,
	employee3: 300,
	employee4: 400,
	employee5: 500,
	employee6: 600,
	employee7: 700
};
for (let key in workers) {
	workers[key] = workers[key] * 1.1;
}
console.log(workers);
workers = {
	employee1: 100,
	employee2: 200,
	employee3: 300,
	employee4: 400,
	employee5: 500,
	employee6: 600,
	employee7: 700
};
for (let key in workers) {
	if (workers[key] <= 400) {
		workers[key] = workers[key] * 1.1;
	}
}
console.log(workers);

arr3 = [1, 2, 3, 4, 5];
arr4 = [6, 7, 8, 9, 10];
obj = {};
for (let i = 0; i < arr3.length; i++) {
	obj[arr3[i]] = arr4[i];
}
console.log(obj);

obj = {1: 6, 2: 7, 3: 8, 4: 9, 5: 10};
let sumKeys = 0;
let sumValues = 0;
for (let key in obj) {
	sumKeys += +key;
	sumValues += obj[key];
}
console.log(sumKeys / sumValues);

obj = {a: 1, b: 2, c: 3, d: 4, e: 5};
let keys = [];
let values = [];
for (let key in obj) {
	keys.push(key);
	values.push(obj[key]);
}
console.log(keys);
console.log(values);

obj = {1: 125, 2: 225, 3: 128, 4: 356, 5: 145, 6: 281, 7: 452};
arr = [];
for (let key in obj) {
	let first = String(obj[key])[0];
	if (first == '1' || first == '2') {
		arr.push(obj[key]);
	}
}
console.log(arr);

arr = ['a', 'b', 'c', 'd', 'e'];
obj = {};
for (let i = 0; i < arr.length; i++) {
	obj[i + 1] = arr[i];
}
console.log(obj);
obj = {};
for (let i = 0; i < arr.length; i++) {
	obj[arr[i]] = i + 1;
}
console.log(obj);

for (let i = 0; i <= 10; i++) {
	console.log(i);
}
for (let i = 10; i >= 0; i--) {
	console.log(i);
}
i = 0;
while (i <= 10) {
	console.log(i);
	i++;
}
res = 1;
for (let i = 1; i <= 10; i++) {
	res *= i;
}
console.log(res);
arr = ['1', '2', '3', '4', '5'];
sum = 0;
for (let elem of arr) {
	sum += +elem;
}
console.log(sum);
obj = {a: 1, b: 2, c: 3};
sum = 0;
for (let key in obj) {
	sum += obj[key];
}
console.log(sum);
arr = [1, 2, 3, 4, 5];
res = '';
for (let elem of arr) {
	if (elem === 3) {
		res = '+++';
		break;
	} else {
		res = '---';
	}
}
console.log(res);
