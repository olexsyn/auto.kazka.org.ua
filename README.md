# Проєкт Авто.Казка

Сайт обліку транспортних засобів та автовласників в ЖК Казка.

## Середовище, мови програмування та фреймворки

Ubuntu 24.04, Nginx, Python, Flask, Jinja, JavaScript, Bootstrap.

## Що тут є

Всі ці файли працювали під сервером Apache складалися до купи SSI від Apache.
Зараз я хочу переробити проєкт під Nginx і Flask, тому трохи змінив структуру і прописав нові шляхи у файлах.

## Приблизна структура

Шлях на сервері: `/home/kazka/auto.kazka.org.ua/`

```
auto.kazka.org.ua/
├── .venv/
├── .git
├── .env
├── app.py
├── data/
│   ├── plates.json
├── templates/
├── static/
│   ├── css/
│   ├── js/
│   ├── images/
│   └── includes/
└── public/
    ├── favicon.ico
    ├── robots.txt
    └── index.html
```

`public/` - каталог для статичних сторінок, які працюють на Nginx без Flask.

`static/includes/` - частини html-коду з яких складається сторінка `index.html`.

файли зі `static/css/` і `static/js/` також є необхідними для `index.html`.

js-скрипт `/static/js/ac_plate.js` використовує файл `data/plates.json`.

В `data/plates.json` записані дані автівок:
```
...
{"lb":"03HB3410","ac":"1","ad":"Seat","mo":"LEON","co":"GRA","ho":"5"}
...
```
- "lb" - номер,
- "ac" - доступ 1 або заборона 0,
- "ad" - бренд виробника автівки,
- "mo" - модель автівки,
- "co" - колір,
- "ho" - будинок (1-9)

Я використовую сторонній модуль https://tarekraafat.github.io/autoComplete.js для візуалізації пошуку в input. Можливо, модуль вже змінився за декілька років, я не знаю.

Пам'ятаю, коли я переходив на Bootstrap v.5, мені прийшлося дещо змінити в його оригінальному css, щоб поле і випадаюче меню виглядали коректно.

## Задача на зараз

- дизайн залишаємо;
- перевірити файли, шляхи в них, можливо є помилки;
- налаштувати Nginx так, щоб коректно працювала поки що одна сторінка: index.html - https://auto.kazka.org.ua/;

## Питання на потім

Чи актуальний/популярний модуль autoComplete.js зараз? Чи є сенс використати щось інше?

### Notes

The default branch has been renamed!

`master` is now named `prod`

If you have a local clone, you can update it by running the following commands.

```
git branch -m master prod
git fetch origin
git branch -u origin/prod prod
git remote set-head origin -a
```
