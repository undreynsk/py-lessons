---
theme: default
title: Урок 14. Функции
colorSchema: light
routerMode: hash
lineNumbers: false
transition: none
mdc: false
drawings:
  persist: false
---

```python
print( 'Hello world!' )
print( 'Hello world!' )
print( 'Hello world!' )
print( 'Hello world!' )
print( 'Hello world!' )
```

<!--
Одно и то же пять раз. Спросить: а если надо сто раз? А если потом
поменять текст - править все сто строк?
-->

---
layout: center
---

<img src="./func-anatomy.png" class="anatomy" />

---

```python {}
# создание
def hello():
    print( 'Hello world!' )

# вызов
hello()
hello()
hello()  # три раза Hello world!
```

<div class="task">

Задачи:

1. Написать функцию `hi()`, которая печатает «Привет!». Вызвать её три раза.
2. А теперь вызвать эту функцию 100 раз.

</div>

---

<div class="two-col">

```python
# 1. три привета
def hi():
    print( 'Привет!' )
hi()
hi()
hi()
```

```python
# 2. сто раз
def hi():
    print( 'Привет!' )

for i in range( 100 ):
    hi()
# функцию пишем один раз,
# а зовём сколько надо
```

</div>

---

## Параметр функции

```python {}
def hello( name ):
    print( 'Привет,', name )

hello( 'Вася' )    # Привет, Вася
hello( 'Богдан' )  # Привет, Богдан

# одна функция, а приветствий сколько хочешь
```

<div class="task">

Задачи:

1. Функция `greet( name )` печатает «Привет, name!» три раза.
2. Функция `power( a, b )` печатает a в степени b. Вызвать её для 2 и 10,
   а потом для 3 и 4.

</div>

---

<div class="two-col">

```python
# 1. три приветствия
def greet( name ):
    for i in range( 3 ):
        print( f'Привет, {name}!' )

greet( 'Вася' )
```

```python
# 2. сразу два параметра
def power( a, b ):
    print( a ** b )

power( 2, 10 )  # 1024
power( 3, 4 )   # 81
```

</div>

---

Параметров может быть сколько угодно. Значения раскладываются по ним
в том порядке, в каком переданы.

```python {1-4|1-4,6|1-4,7}
def minus( a, b ):
    print( 'a =', a )
    print( 'b =', b )
    print( a - b )

minus( 10, 3 )  # a = 10, b = 3, получится 7
minus( 3, 10 )  # a = 3, b = 10, получится -7
# те же числа, а ответ другой
```

<div class="task">

Задачи:

1. Функция `hello( N, name )` печатает «Hello, name!» N раз.
2. Функция `rect( w, h )` печатает площадь и периметр прямоугольника.

</div>

---

<div class="two-col">

```python
# 1. N приветствий
def hello( N, name ):
    for i in range( N ):
        print( f'Hello, {name}!' )

hello( 5, 'Nick' )
```

```python
# 2. площадь и периметр
def rect( w, h ):
    print( 'Площадь:', w * h )
    print( 'Периметр:', 2 * ( w + h ) )

rect( 3, 5 )  # 15 и 16
```

</div>

---

Имя функции - это глагол: что она делает. Латиницей, маленькими буквами,
слова через подчёркивание: `show_price`, `count_words`.

```python {1-2|4-5|7-8}
def show_price():     # сразу понятно, что внутри
    pass

def f():              # работает, но что это?
    pass

def показать_цену():  # так писать не надо
    pass              # нелатинские названия не используем
```

---

Функцию можно создать внутри другой функции.
Снаружи её не видно: она живёт только внутри своей.

```python {all|6|1|4|2|3|7}
def outer():
    def inner():
        print( 'я внутри' )
    inner()  # отсюда вызвать можно

outer()      # я внутри
inner()      # NameError: снаружи inner нет
```

<div class="task">

Задачи:

1. Написать функцию, которая внутри себя создаёт вторую `i_am_func()`
   и вызывает её. Потом попробовать вызвать внутреннюю снаружи
   и прочитать, что скажет Python.
2. Добавить снаружи вторую функцию с тем же именем `i_am_func()`,
   но с другим выводом, и вызвать её.

</div>

---

## Задачи

<div class="tasks">

**1.** Функция `calculate_average_grade( grades )` принимает список оценок
и печатает среднюю оценку студента.

**2.** Функция `word_counter( text )` принимает текст и печатает,
сколько в нём слов.

Подсказки: `sum` и `len` для первой, `split` для второй.

</div>

---

```python
# 1. средняя оценка
def calculate_average_grade( grades ):
    average = sum( grades ) / len( grades )
    print( f'Средняя оценка: {average}' )

calculate_average_grade( [ 2, 3, 4, 5, 2, 4, 5 ] )
```

```python
# 2. сколько слов
def word_counter( text ):
    words = text.split()
    print( f'Слов в тексте: {len(words)}' )

word_counter( 'в лесу родилась ёлочка' )
```

---

## Задачи

<div class="tasks">

**3.** Функция `is_prime( number )` печатает, простое число или нет.
Простое - то, которое делится только на 1 и на себя.

**4.** Функция `convert_temperature( celsius )` печатает температуру
в Фаренгейтах и Кельвинах.

Формулы: F = C * 9 / 5 + 32,   K = C + 273.15

</div>

---

Флаг `prime`: нашли делитель - сбросили его в `False`.

```python {1-3|1-2,4-6|1-2,7-10}
# 3. простое число
def is_prime( number ):
    prime = number >= 2  # 0 и 1 не простые
    for i in range( 2, number ):
        if number % i == 0:
            prime = False
    if prime:
        print( number, '- простое' )
    else:
        print( number, '- не простое' )

is_prime( 7 )            # 7 - простое
```

<div class="task">

Цикл крутится до конца, даже когда делитель уже найден.
На следующем уроке научимся выходить из функции сразу.

</div>

---

Внутри функции можно заводить свои переменные: `f` и `k`.

```python {1-4|1-2,5-6}
# 4. градусы
def convert_temperature( celsius ):
    f = celsius * 9 / 5 + 32
    k = celsius + 273.15
    print( f'Фаренгейт: {f}' )
    print( f'Кельвин: {k}' )

convert_temperature( 25 )
# Фаренгейт: 77.0
# Кельвин: 298.15
```

---

## Задача 5

<div class="tasks">

Дядя работает в пиццерии и просит посчитать стоимость пиццы.

Функция `calculate_pizza_cost( size, toppings )` принимает размер
(`'s'`, `'m'` или `'l'`) и количество добавок.

`s` - 200 рублей, `m` - 300, `l` - 400. Каждая добавка плюс 50.

Подсказка: размеры и цены просятся в словарь.

</div>

---

```python {1,2|1,3|1,4-6|1,7-8}
def calculate_pizza_cost( size, toppings ):
    sizes = { 's': 200, 'm': 300, 'l': 400 }
    size = size.lower()
    if size in sizes:
        cost = sizes[ size ] + toppings * 50
        print( f'Стоимость пиццы: {cost} рублей' )
    else:
        print( 'Нет такого размера' )

calculate_pizza_cost( 'M', 3 )  # 450 рублей
```

---

## Самостоятельно

<div class="tasks">

**6.** `check_number( k, n )` - печатает, чётное ли k и кратно ли оно числу n.

**7.** `is_palindrome( word )` - печатает, палиндром слово или нет.
Палиндром читается одинаково в обе стороны.

**8.** `generate_random_numbers( count, minimum, maximum )` - печатает список
случайных чисел.

</div>

---

## Кто дошёл

<div class="tasks">

**9.** `generate_password( length )` - случайный пароль из букв, цифр и знаков.
Пригодится `random.choice`.

**10.** `calculate_salary( rate, hours )` - зарплата, причём за часы сверх 40
платят по полуторной ставке.

**11.** `fuel_cost_calculator( consumption, distance, price )` - расход топлива
на поездку и её стоимость.

**12.** `grade_students( grades )` - по списку баллов напечатать оценки.

</div>

---
layout: center
class: question
---

# Зачем нужны функции?

---
layout: center
class: question
---

# Что будет, если функцию<br>создать, но не вызвать?

---
layout: center
class: question
---

# Важен ли порядок значений<br>при вызове функции?

