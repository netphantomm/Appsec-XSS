# DOM XSS — Лабораторная работа

## Цель работы

Изучить механизм возникновения DOM-based XSS
и способы безопасного вывода пользовательских данных.

## Используемые технологии

- HTML
- CSS
- JavaScript
- Kali Linux
- Firefox Developer Tools

## 1. Использование innerHTML

Метод позволяет браузеру интерпретировать
заданную строку как HTML-разметку.

![innerHTML](screenshots/innerHTML.png)

## 2. Использование textContent

Свойство textContent позволяет выводить данные
в виде обычного текста.

![textContent](screenshots/textContent.png)

## 3. Защищённая версия

Для вывода пользовательских данных используется
свойство textContent.

![Fixed](screenshots/fixed.png)

## Вывод

В ходе работы изучено различие между innerHTML
и textContent. Для безопасного вывода обычного
текста рекомендуется использовать textContent.