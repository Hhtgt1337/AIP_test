const root=document.getElementById('examples');
function group(title,html){let s=document.createElement('section');s.innerHTML='<h2>'+title+'</h2>'+html;root.append(s);return s;}
let attrs=group('Атрибуты','<input value="text" class="www zzz"><button>Проверить и изменить</button><div data-text="str">Текст</div><div data-product-price="1000" data-product-amount="5">Яблоки</div><input data-length="5"><input data-min="3" data-max="8"><button class="read">Число кликов</button><button class="show">Показать клики</button><p></p><p></p><p></p><output></output>');
let inp=attrs.querySelector('input'),out=attrs.querySelector('output'),btn=attrs.querySelector('button');
console.log(inp.getAttribute('value'),inp.getAttribute('class'));
inp.setAttribute('value','text');inp.setAttribute('class','valid');console.log(inp.hasAttribute('value'));inp.removeAttribute('value');console.log(inp.hasAttribute('value'));
let divs=attrs.querySelectorAll('div');divs[0].addEventListener('click',()=>divs[0].textContent+=divs[0].dataset.text);
divs[1].addEventListener('click',()=>divs[1].textContent+=' '+Number(divs[1].dataset.productPrice)*Number(divs[1].dataset.productAmount));
let clicks=0;btn.addEventListener('click',()=>{clicks++;btn.setAttribute('data-clicks',clicks);});
attrs.querySelector('.read').onclick=()=>out.textContent=btn.getAttribute('data-clicks')||0;attrs.querySelector('.show').onclick=()=>out.textContent=btn.getAttribute('data-clicks')||0;
let lengthInput=attrs.querySelector('[data-length]');lengthInput.onblur=()=>out.textContent=lengthInput.value.length===Number(lengthInput.dataset.length)?'ok':'length';
let rangeInput=attrs.querySelector('[data-min]');rangeInput.onblur=()=>out.textContent=rangeInput.value.length>=Number(rangeInput.dataset.min)&&rangeInput.value.length<=Number(rangeInput.dataset.max)?'ok':'range';
attrs.querySelectorAll('p').forEach((p,i)=>p.setAttribute('data-num',i+1));
let classes=group('Классы','<p class="www ggg zzz"></p><button>Переключить www</button><output></output>');
let p=classes.querySelector('p');console.log(p.classList.length,[...p.classList]);p.classList.add('xxx');p.classList.remove('www','zzz');console.log(p.classList.contains('ggg'));classes.querySelector('button').onclick=()=>p.classList.toggle('www');
classes.querySelector('output').textContent='colored описывает роль или состояние элемента, поэтому смена палитры не требует переименования класса.';
