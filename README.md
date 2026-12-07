# Travel Agency API

Лабораторна робота №5 з дисципліни "Конструювання програмного забезпечення". Це REST API турагенції. Сутності взято з курсової роботи з проєктування баз даних. Проєкт побудовано на [se-backend-boilerplate](https://github.com/University-of-Intelligent-Technologies/se-backend-boilerplate), який використовує Express, TypeORM 0.2, PostgreSQL і TypeScript.

## Запуск

```bash
npm install
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d db_postgres
npm run migration:run
npm run seed:run
npm run dev
```

API слухає `http://localhost:4000/v1`. PostgreSQL слухає `localhost:8432`, користувач `walter`, пароль `white`, база `boilerplate`.

Сід створює користувачів boilerplate і частину даних з курсової: країни, міста, готелі, туроператорів, перевізників, тури, виїзди, клієнтів, туристів і бронювання.

Щоб отримати токен, надішліть `POST /v1/auth/login` з email `admin@admin.com` і паролем `pass1`. Сервер поверне рядок `Bearer ...`. Передавайте його в заголовку `Authorization`.

## Сутності та зв'язки

| Сутність        | Таблиця           | ManyToOne                                     | OneToMany                    | ManyToMany                         |
| --------------- | ----------------- | --------------------------------------------- | ---------------------------- | ---------------------------------- |
| `Country`       | `countries`       |                                               | `City`                       |                                    |
| `City`          | `cities`          | `Country`                                     | `Hotel`                      |                                    |
| `Hotel`         | `hotels`          | `City`                                        | `TourHotel`                  |                                    |
| `TourOperator`  | `tour_operators`  |                                               | `Tour`                       |                                    |
| `Carrier`       | `carriers`        |                                               | `TourDeparture`              |                                    |
| `Tour`          | `tours`           | `TourOperator`, `User` як автор               | `TourHotel`, `TourDeparture` |                                    |
| `TourHotel`     | `tour_hotels`     | `Tour`, `Hotel`                               |                              |                                    |
| `TourDeparture` | `tour_departures` | `Tour`, `Carrier`                             | `Booking`                    |                                    |
| `Client`        | `clients`         |                                               | `Booking`                    |                                    |
| `Tourist`       | `tourists`        |                                               |                              | `Booking`                          |
| `Booking`       | `bookings`        | `Client`, `TourDeparture`, `User` як менеджер |                              | `Tourist` через `booking_tourists` |

Відмінності від схеми курсової:

- Працівників з курсової замінили користувачі boilerplate з таблиці `users`. Тому `tours.created_by_id` і `bookings.manager_id` посилаються на `users`.
- Складений тип `ADDRESS` зберігається як вбудована сутність `Address`. Її поля лежать у колонках `address_city`, `address_street` і `address_house`.
- Таблиця `tour_hotels` має додаткове поле `visit_order` з порядком готелів у турі. Тому `TourHotel` є окремою сутністю, а не зв'язком `@ManyToMany`.

Сутності містять обмеження зі схеми курсової: `UNIQUE`, `CHECK`, зовнішні ключі й `ON DELETE CASCADE`. Таблиці створює міграція [`CreateTravelAgency`](src/orm/migrations/1796652514839-CreateTravelAgency.ts). Її згенеровано командою `npm run migration:generate`.

## Структура

```
src/
├─ orm/entities/     сутності TypeORM
├─ orm/migrations/   міграції
├─ orm/seeds/        тестові дані
├─ dto/              DTO і правила валідації
├─ services/         запити до бази, CrudService і сервіси сутностей
├─ controllers/      обробники запитів
└─ routes/v1/        маршрути
```

## Ендпоінти

Кожен ресурс має п'ять маршрутів:

| Метод    | Маршрут            | Дія                                    | Код                |
| -------- | ------------------ | -------------------------------------- | ------------------ |
| `GET`    | `/v1/<ресурс>`     | список записів                         | 200                |
| `GET`    | `/v1/<ресурс>/:id` | один запис                             | 200, 404           |
| `POST`   | `/v1/<ресурс>`     | створення                              | 201, 400           |
| `PATCH`  | `/v1/<ресурс>/:id` | оновлення переданих полів              | 200, 400, 404      |
| `DELETE` | `/v1/<ресурс>/:id` | видалення, лише для ролі ADMINISTRATOR | 200, 403, 404, 409 |

Відповіді містять дані зі зв'язаних таблиць:

| Ресурс             | Пов'язані дані у відповіді                                                   |
| ------------------ | ---------------------------------------------------------------------------- |
| `/countries`       | міста                                                                        |
| `/cities`          | країна, готелі                                                               |
| `/hotels`          | місто з країною                                                              |
| `/tour-operators`  | тури                                                                         |
| `/carriers`        | немає                                                                        |
| `/tours`           | туроператор, автор, готелі з містом і країною в порядку відвідування, виїзди |
| `/tour-departures` | тур з туроператором, перевізник                                              |
| `/clients`         | бронювання                                                                   |
| `/tourists`        | бронювання                                                                   |
| `/bookings`        | клієнт, виїзд з туром і перевізником, менеджер, туристи                      |

Кожен маршрут вимагає токен. Без токена сервер повертає 401. Якщо тіло запиту посилається на запис, якого немає, наприклад `countryId: 999`, сервер повертає 400. Дублікат унікального значення дає 409. Видалення запису, на який посилаються інші записи, теж дає 409.

Приклад тіла `POST /v1/tours`. Автором туру стає користувач, чий токен передано в запиті:

```json
{
  "tourOperatorId": 1,
  "name": "Лазурний берег і Барселона",
  "description": "Ніцца та Барселона в одній подорожі",
  "durationDays": 8,
  "basePrice": 48000,
  "hotels": [
    { "hotelId": 1, "visitOrder": 1 },
    { "hotelId": 5, "visitOrder": 2 }
  ]
}
```

`POST /v1/bookings` приймає масив `touristIds`, наприклад `[1, 2]`. Якщо менеджера не вказано, ним стає користувач, чий токен передано в запиті.

## Postman

Колекція лежить у файлі [`postman/Travel_Agency_API.postman_collection.json`](postman/Travel_Agency_API.postman_collection.json). Першим виконайте запит `Auth / Login`. Він зберігає токен у змінну колекції.

Далі для кожної сутності йде папка з чотирма запитами: список, створення, отримання за id і оновлення. Папка `Errors` перевіряє відповіді з помилками. Папка `Delete` видаляє записи, створені колекцією.

Кожен із 55 запитів має тести. Частина тестів перевіряє вкладені дані зі зв'язаних таблиць. Runner запускає всю колекцію одним прогоном, і всі 87 тестів проходять.

## Скріншоти

На скріншотах 02, 03 і 05 частину вкладених об'єктів згорнуто, щоб відповідь вмістилася на екран.

`POST /v1/auth/login` повертає токен:

![Login](docs/screenshots/01-login.png)

`GET /v1/tours/11` повертає тур з туроператором, автором і готелями. Кожен готель містить місто з країною:

![GET /tours/:id](docs/screenshots/02-tour-with-relations.png)

`GET /v1/bookings/1` повертає бронювання з клієнтом, виїздом, менеджером і туристами. Туристи приходять через зв'язок ManyToMany:

![GET /bookings/:id](docs/screenshots/03-booking-with-relations.png)

`GET /v1/hotels` повертає готелі з містом і країною:

![GET /hotels](docs/screenshots/04-hotels-list.png)

`POST /v1/tours` створює тур з двома готелями і повертає 201:

![POST /tours](docs/screenshots/05-create-tour.png)

`PATCH /v1/bookings/5` змінює статус бронювання і суму оплати:

![PATCH /bookings/:id](docs/screenshots/06-update-booking.png)

`DELETE /v1/tours/16` видаляє тур, створений на скріншоті 05:

![DELETE](docs/screenshots/07-delete.png)

Runner запускає всю колекцію. Усі 87 тестів проходять:

![Collection Runner](docs/screenshots/08-runner.png)
