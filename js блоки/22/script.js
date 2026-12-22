const root=document.getElementById('examples');
function group(title,html){let s=document.createElement('section');s.innerHTML='<h2>'+title+'</h2>'+html;root.append(s);return s;}
let direct=group('Стили через style','<div>Блок с размерами и границей</div><button>Размеры</button><button>Шрифт и фон</button>');
let block=direct.querySelector('div'),buttons=direct.querySelectorAll('button');
buttons[0].onclick=()=>{block.style.width='240px';block.style.height='80px';block.style.border='2px solid black';};
buttons[1].onclick=()=>{block.style.fontSize='20px';block.style.borderTop='3px solid red';block.style.backgroundColor='lightyellow';};
let list=group('Стили списка','<ul><li>Первый</li><li>Второй</li><li>Третий</li></ul><button>Расположить</button>');
list.querySelector('button').onclick=()=>list.querySelectorAll('li').forEach(li=>li.style.cssFloat='left');
let classes=group('Классы','<style>.colored{color:red}.crossed{text-decoration:line-through}.bold{font-weight:bold}</style><p>Текст для оформления</p><button>Перечеркнуть</button><button>Жирный</button><button>Красный</button>');
let p=classes.querySelector('p'),classButtons=classes.querySelectorAll('button');
classButtons[0].onclick=()=>p.classList.toggle('crossed');
classButtons[1].onclick=()=>p.classList.toggle('bold');
classButtons[2].onclick=()=>p.classList.toggle('colored');
