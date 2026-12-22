---
theme: default
title: Урок 15. Возвращение значений
colorSchema: light
routerMode: hash
lineNumbers: false
transition: none
mdc: false
drawings:
  persist: false
---

Пока функция только печатает. Забрать результат не выходит:
внутри он есть, а наружу не попадает.

```python {all|1-2|4|5|6}
def summa( a, b ):
    print( a + b )

x = summa( 5, 10 )   # на экране 15
print( x )           # None - наружу ничего не вышло
print( x + 1 )       # TypeError: с None не посчитать
```

<!--
Это тупик, в который упёрлись на прошлом уроке.
Спросить: почему print( x ) печатает None, если на экране было 15?
-->

---

`return` отдаёт значение туда, откуда функцию вызвали.
Сама `summa` ничего не печатает - печатаем мы снаружи.

````md magic-move
```python
def summa( a, b ):
    print( a + b )

x = summa( 5, 10 )
print( x )           # None
```

```python
def summa( a, b ):
    return a + b     # считаем и отдаём наружу

n = summa( 5, 10 )
print( n )           # 15
print( n * 2 )       # 30 - значение считается дальше
```
````

<div class="task">

Задача: функция `price_with_tax( price )` возвращает цену с наценкой 10%.
Посчитать для 1200 и для 950, сложить два ответа и вывести сумму.

</div>

<!--
Щелчок превращает print в return прямо на глазах - пусть увидят,
что изменилась одна строка, а поведение стало другим.
-->

---

```python
def price_with_tax( price ):
    return price + price * 10 / 100

a = price_with_tax( 1200 )
b = price_with_tax( 950 )
print( a )        # 1320.0
print( b )        # 1045.0
print( a + b )    # 2365.0
```

---

Своя функция теперь работает как `sum` или `len`:
её можно поставить прямо в выражение.

```python
def area( w, h ):
    return w * h

print( area( 3, 5 ) )                 # 15
print( area( 3, 5 ) + area( 2, 4 ) )  # 23
total = area( 3, 5 ) * 2
print( total )                        # 30
```

<div class="task">

Задача: функция `perimeter( w, h )` возвращает периметр прямоугольника.
Вывести периметр для 3 на 5 и для 2 на 4, а потом их сумму - одной строкой.

</div>

---

```python
def perimeter( w, h ):
    return 2 * ( w + h )

print( perimeter( 3, 5 ) )   # 16
print( perimeter( 2, 4 ) )   # 12
print( perimeter( 3, 5 ) + perimeter( 2, 4 ) )
# 28 - обе функции посчитались и сложились
```

---

`return` не только отдаёт значение, но и выходит из функции.
Строки после него не выполняются.

```python {all|2|3|4}
def check():
    print( 'эта строка выполнится' )
    return
    print( 'а эта - нет' )

x = check()
print( x )   # None - return без значения даёт None
```

<Mark text="45 минут - конец 1 части" />

---

Точек выхода может быть несколько - сработает первая.

<div class="two-col">

```python
# через промежуточную переменную
def module( num ):
    result = num
    if num < 0:
        result = -num
    return result
```

```python
# то же самое, но короче
def module( num ):
    if num < 0:
        return -num
    return num
```

</div>

<div class="task">

Задача: функция `sign( num )` возвращает «плюс», «минус» или «ноль».

</div>

---

```python
def sign( num ):
    if num > 0:
        return 'плюс'
    if num < 0:
        return 'минус'
    return 'ноль'

print( sign( 7 ) )    # плюс
print( sign( -3 ) )   # минус
print( sign( 0 ) )    # ноль
```

---

Аннотация - подпись к переменной: какой в ней тип.
Python её не проверяет, она нужна человеку, который читает код.

```python
name: str = 'Иван'
age: int = 25
prices: list = [ 100, 250 ]

print( type( name ) )    # <class 'str'>
print( type( age ) )     # <class 'int'>
print( type( prices ) )  # <class 'list'>
```

<div class="task">

Задача: объявить с аннотацией три переменные - строку, дробное число
и True или False. Присвоить значения и распечатать типы через `type()`.

</div>

---

```python
word: str = 'привет'
height: float = 1.75
is_ready: bool = True

print( type( word ) )      # <class 'str'>
print( type( height ) )    # <class 'float'>
print( type( is_ready ) )  # <class 'bool'>
```

---

У аргументов тип пишут через двоеточие, а у результата после стрелки.
Ничего не возвращает - пишут `-> None`.

```python
def add_numbers( a: int, b: int ) -> int:
    return a + b

def log_message( message: str ) -> None:
    print( message )

print( add_numbers( 2, 3 ) )   # 5
log_message( 'готово' )        # готово
```

<div class="task">

Задача: дописать аннотации к функции `price_with_tax` из начала урока:
что она принимает и что возвращает.

</div>

---

```python
def price_with_tax( price: float ) -> float:
    return price + price * 10 / 100

print( price_with_tax( 1200 ) )   # 1320.0

# аннотация ничего не проверяет: передали целое,
# а вернулось дробное - Python не возражает
```

<Mark text="90 минут - конец 2 части" />

---

## Задачи

<div class="tasks">

**1.** `is_prime( number )` - возвращает `True`, если число простое,
и `False`, если нет. Простое делится только на 1 и на себя.

**2.** `length( word )` - возвращает длину строки.
Функцией `len` пользоваться нельзя.

Проверить на числах 7, 10, 1 и на словах «привет» и «да».

</div>

---

```python {all|2-3|4-6|7}
def is_prime( number: int ) -> bool:
    if number < 2:
        return False
    for i in range( 2, number ):
        if number % i == 0:
            return False
    return True

print( is_prime( 7 ) )    # True
print( is_prime( 10 ) )   # False
print( is_prime( 1 ) )    # False
```

<div class="task">

На прошлом уроке цикл крутился до конца и флаг гасили вручную.
Теперь `return` выходит из функции сразу, как нашёл делитель.

</div>

---

```python
def length( word: str ) -> int:
    count = 0
    for letter in word:
        count = count + 1
    return count

print( length( 'привет' ) )   # 6
print( length( 'да' ) )       # 2
# len делает то же самое, но её нельзя
```

---

## Задачи

<div class="tasks">

**3.** `str_filter( words, n )` - принимает список слов и число n,
возвращает список слов длиной не меньше n.

**4.** `get_min( numbers )` - возвращает наименьшее число списка.
Функцией `min` пользоваться нельзя.

Списки заведите прямо в коде, вводить ничего не надо.

</div>

---

```python
def str_filter( words: list, n: int ) -> list:
    result = []
    for word in words:
        if len( word ) >= n:
            result.append( word )
    return result

words = [ 'кот', 'собака', 'ёж', 'лошадь' ]
print( str_filter( words, 3 ) )
# ['кот', 'собака', 'лошадь']
```

---

```python
def get_min( numbers: list ) -> int:
    smallest = numbers[ 0 ]
    for number in numbers:
        if number < smallest:
            smallest = number
    return smallest

print( get_min( [ 20, 12, 3, 58, 1 ] ) )   # 1
# первый элемент считаем самым маленьким
# и сравниваем с ним все остальные
```

---

Задача 5: `is_even( num )` возвращает `True`, если число чётное.
Решение помещается в одну строку.

```python
def is_even( num: int ) -> bool:
    return num % 2 == 0

print( is_even( 10 ) )   # True
print( is_even( 7 ) )    # False
```

<div class="task">

Сравнение само даёт `True` или `False` - его и возвращаем. `if` здесь не нужен.

</div>

<Mark text="140 минут - конец разбора задач" />

---

## Самостоятельно

<div class="tasks">

**6.** `get_max( numbers )` - наибольшее число списка,
функцией `max` пользоваться нельзя.

**7.** `unique_elements( items )` - список без повторов.

**8.** `average_string_length( words )` - средняя длина строк.

</div>

---

## Кто дошёл

<div class="tasks">

**9.** `find_duplicates( items )` - элементы, которые встречаются
в списке больше одного раза.

**10.** `arithmetic_progression_sum( a, d, n )` - сумма первых n членов
прогрессии: S = ( 2a + ( n - 1 ) * d ) * n / 2.

**11.** `binary_search( numbers, target )` - индекс числа
в отсортированном списке или -1, если числа нет.

</div>

---
layout: center
class: question
---

# Чем return отличается от print?

---
layout: center
class: question
---

# Что вернёт функция,<br>в которой нет return?

---
layout: center
class: question
---

# Сколько return может быть<br>в одной функции?

<Mark text="180 минут - конец урока" />
