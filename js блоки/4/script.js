let a = 15;
console.log(a > 10);
console.log(a < 10);
console.log(a >= 10);
console.log(a <= 10);

a = 10;
console.log(a == 10);
a = 5;
console.log(a != 10);
console.log(a !== '5');

let b = 'abc';
let c = 'abc';
console.log(b == c);
b = '123';
c = 123;
console.log(b == c);
console.log(b === c);

a = 3;
console.log(a > 0 && a < 5);
a = 15;
console.log(a >= 10 && a <= 20);
let d = 1;
let e = 3;
console.log(d <= 1 && e >= 3);

a = -10;
b = -10;
console.log(a >= 0 || b >= 0);
a = 0;
b = 0;
console.log(a >= 0 || b >= 0);
a = -5;
b = 15;
console.log(a >= 0 || b >= 0);
a = 1;
console.log(a == 0 || a == 1);
a = 2;
console.log(a == 0 || a == 1 || a == 2);

a = 3;
console.log((a > 5 && a < 10) || a == 20);
console.log(a == 9 || (a > 10 && a < 20) || (a > 20 && a < 30));

a = 5;
b = 5;
console.log(!(a >= 0 || b <= 10));

let f = true;
console.log(f === true);
f = false;
console.log(f === false);

a = 3;
if (a) {
	console.log('+++');
} else {
	console.log('---');
}
a = '';
if (a) {
	console.log('+++');
} else {
	console.log('---');
}
a = '0';
if (a) {
	console.log('+++');
} else {
	console.log('---');
}

let g = true;
let h = true;
if (g && h) {
	console.log('+++');
} else {
	console.log('---');
}
if (g && !h) {
	console.log('+++');
} else {
	console.log('---');
}
if (!g && !h) {
	console.log('+++');
} else {
	console.log('---');
}

let day = 15;
if (day >= 1 && day <= 10) {
	console.log('первая декада');
} else if (day >= 11 && day <= 20) {
	console.log('вторая декада');
} else if (day >= 21 && day <= 31) {
	console.log('третья декада');
} else {
	console.log('ошибка');
}

let lang = 'ru';
switch (lang) {
	case 'ru':
		console.log('rus');
		break;
	case 'en':
		console.log('eng');
		break;
	case 'de':
		console.log('deu');
		break;
	default:
		console.log('language not supported');
}

a = 1;
let res = a >= 0 ? '1' : '2';
console.log(res);

a = 4;
if (a % 2 == 0) {
	console.log('четное');
} else {
	console.log('нечетное');
}
a = 9;
if (a % 3 == 0) {
	console.log('делится на 3');
} else {
	console.log('не делится на 3');
}

a = 120;
if (a % 10 == 0) {
	console.log('последняя цифра 0');
}
a = 123;
b = String(a).slice(-1);
if (b == '0' || b == '2' || b == '4' || b == '6' || b == '8') {
	console.log('четное');
} else {
	console.log('нечетное');
}

let arr = [1, 2, 3];
if (arr.length == 3) {
	console.log(arr[0] + arr[1] + arr[2]);
}

let s = 'abcde';
console.log(s[0] == 'a');
console.log(s[s.length - 1] == 'x');
console.log(s[0] == 'a' || s[0] == 'b');

let m = 25;
if (m < 20) {
	console.log('первая треть');
} else if (m < 40) {
	console.log('вторая треть');
} else {
	console.log('третья треть');
}

let month = 5;
if (month == 12 || month == 1 || month == 2) {
	console.log('зима');
} else if (month >= 3 && month <= 5) {
	console.log('весна');
} else if (month >= 6 && month <= 8) {
	console.log('лето');
} else if (month >= 9 && month <= 11) {
	console.log('осень');
} else {
	console.log('ошибка');
}

let n = 12345;
let first = String(n)[0];
if (first == '1' || first == '2' || first == '3') {
	console.log('+++');
} else {
	console.log('---');
}

n = 123;
console.log(Number(String(n)[0]) + Number(String(n)[1]) + Number(String(n)[2]));

n = 123033;
s = String(n);
let s1 = +s[0] + +s[1] + +s[2];
let s2 = +s[3] + +s[4] + +s[5];
if (s1 == s2) {
	console.log('суммы равны');
} else {
	console.log('суммы не равны');
}

let age2 = 17;
let adult;
if (age2 >= 18) {
	adult = true;
} else {
	adult = false;
}
console.log(adult);

let age3 = 19;
let res2;
if (age3 >= 18) {
	if (age3 <= 23) {
		res2 = 'от 18 до 23';
	} else {
		res2 = 'больше 23';
	}
} else {
	res2 = 'меньше 18';
}
console.log(res2);

let num1 = '1';
let num2 = '2';
if (Number(num1) + Number(num2) === 3) {
	console.log('+++');
} else {
	console.log('---');
}
let num = 123;
if (String(num)[0] === '1') {
	console.log('+++');
} else {
	console.log('---');
}
console.log(String(num).length === 3);
let num3 = '123033';
let sum1 = +num3[0] + +num3[1] + +num3[2];
let sum2 = +num3[3] + +num3[4] + +num3[5];
if (sum1 == sum2) {
	console.log('суммы равны');
} else {
	console.log('суммы не равны');
}

let age = confirm('Вам уже 18 лет?');
if (age) {
	alert('Доступ разрешен');
} else {
	alert('Доступ запрещен');
}
