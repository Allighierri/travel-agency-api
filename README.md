# Travel Agency API

Лабораторні роботи №5 і №6 з дисципліни "Конструювання програмного забезпечення". Це REST API турагенції. Сутності взято з курсової роботи з проєктування баз даних. Проєкт побудовано на [se-backend-boilerplate](https://github.com/University-of-Intelligent-Technologies/se-backend-boilerplate), який використовує Express, TypeORM 0.2, PostgreSQL і TypeScript.

У лабораторній №5 з'явилися сутності, міграції та CRUD. Лабораторна №6 розділила код на шари: валідація в middleware, контролер, сервіс і репозиторій. Відповіді API тепер будують класи `ResponseDTO`. Подробиці в розділі [Архітектура](#архітектура).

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
├─ orm/entities/                 сутності TypeORM
├─ orm/migrations/               міграції
├─ orm/seeds/                    тестові дані
├─ routes/v1/                    маршрути, які ставлять middleware перед контролером
├─ middleware/validation/        BodyValidator і валідатори кожної сутності
├─ controllers/                  функції-контролери
├─ services/                     CrudService і сервіс-клас кожної сутності
└─ dto/                          RequestDTO для тіла запиту і ResponseDTO для відповіді
```

## Архітектура

Запит `POST /v1/hotels` проходить такі кроки:

1. Маршрут у `src/routes/v1/hotels.ts` викликає middleware по черзі.
2. `checkJwt` перевіряє токен.
3. `validatorCreateHotel` перевіряє `req.body`.
4. Контролер `createHotel` викликає `HotelService`.
5. `HotelService` зберігає готель через репозиторій TypeORM `Repository<Hotel>`.
6. Контролер загортає збережений готель у `HotelResponseDTO` і надсилає відповідь.

| Шар        | Де лежить                                       | Роль                                                                                                                                                                 |
| ---------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Middleware | `src/middleware/validation/<сутність>/index.ts` | Перевіряє `req.body` функціями бібліотеки `validator`. Якщо дані некоректні, кидає `CustomError` з кодом 400. Якщо коректні, залишає в `req.body` лише описані поля. |
| Controller | `src/controllers/<сутність>/index.ts`           | Бере дані з `req`, створює сервіс і викликає його метод. Результат загортає в `ResponseDTO`. З репозиторієм не працює.                                               |
| Service    | `src/services/<Сутність>Service.ts`             | Містить бізнес-логіку і всю роботу з репозиторієм. Якщо запису немає, кидає 404. Тур і його готелі зберігає в одній транзакції.                                      |
| Repository | `getRepository(Entity)` з TypeORM               | Читає й записує таблиці. Його викликає тільки сервіс.                                                                                                                |

Валідатори й контролери є `async`-функціями, які кидають помилки. Пакет `express-async-errors` передає ці помилки в `errorHandler`. `errorHandler` перетворює помилки обмежень PostgreSQL на відповіді 400 або 409.

### Middleware

Кожна сутність має валідатор для `POST` і для `PATCH`. Обидва перевіряють ті самі поля, але в `PATCH` усі поля необов'язкові:

```ts
// src/middleware/validation/hotels/index.ts
const validateHotel = (body: unknown, mode: ValidationMode) =>
  new BodyValidator<HotelRequestDTO>(body, mode)
    .id('cityId', { required: true })
    .text('name', { required: true, maxLength: 100 })
    .address('address', { required: true })
    .text('description', { required: true, maxLength: 5000 })
    .phone('phone', { required: true })
    .email('email', { required: true })
    .validated();

export async function validatorCreateHotel(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateHotel(req.body, 'create');
  return next();
}

export async function validatorEditHotel(req: Request, _res: Response, next: NextFunction): Promise<void> {
  req.body = validateHotel(req.body, 'update');
  return next();
}
```

`BodyValidator` збирає помилки всіх полів і повертає їх однією відповіддю. Кожна перевірка викликає функції `validator`. Так `BodyValidator` перевіряє суму грошей:

```ts
// src/middleware/validation/BodyValidator.ts
money(name: keyof T & string, { positive = false, ...options }: Options & { positive?: boolean } = {}) {
  return this.field(name, options, (value) =>
    typeof value === 'number' &&
    validator.isFloat(String(value), positive ? { gt: 0, max: MONEY_MAX } : { min: 0, max: MONEY_MAX }) &&
    validator.isDecimal(String(value), { decimal_digits: '0,2' })
      ? null
      : `must be a number ${positive ? '> 0' : '>= 0'} with at most 2 decimal places`,
  );
}

validated(): Partial<T> {
  // ... невідомі поля, порожній PATCH, перевірки кількох полів
  if (errors.length !== 0) {
    throw new CustomError(400, 'Validation', 'Validation error', null, null, errors);
  }
  return this.data;
}
```

Валідатор підключено в маршруті перед контролером:

```ts
// src/routes/v1/hotels.ts
router.get('/', [checkJwt], listHotels);
router.get('/:id([0-9]+)', [checkJwt], showHotel);
router.post('/', [checkJwt, validatorCreateHotel], createHotel);
router.patch('/:id([0-9]+)', [checkJwt, validatorEditHotel], editHotel);
router.delete('/:id([0-9]+)', [checkJwt, checkRole(['ADMINISTRATOR'])], destroyHotel);
```

### Service

Кожна сутність має свій сервіс-клас. Спільні методи `findAll`, `findOne`, `create`, `update` і `delete` лежать у базовому класі `CrudService`:

```ts
// src/services/HotelService.ts
export class HotelService extends CrudService<Hotel, HotelRequestDTO> {
  constructor() {
    super(Hotel, 'Hotel', ['city', 'city.country']);
  }
}

// src/services/CrudService.ts
export class CrudService<T extends { id: number }, Dto = DeepPartial<T>> {
  protected get repository(): Repository<T> {
    return getRepository(this.entity);
  }

  protected notFound(id: number) {
    return new CustomError(404, 'General', `${this.entityName} with id:${id} not found.`);
  }

  // Reads one record with its relations, undefined when there is none.
  protected load(id: number): Promise<T | undefined> {
    return this.repository.findOne(id, { relations: this.relations });
  }

  async findOne(id: number): Promise<T> {
    const record = await this.load(id);
    if (!record) throw this.notFound(id);
    return record;
  }

  async update(id: number, dto: Partial<Dto>): Promise<T> {
    const existing = await this.repository.findOne(id);
    if (!existing) throw this.notFound(id);
    await this.repository.save(this.repository.merge(existing, this.toEntity(dto)) as DeepPartial<T>);
    return this.findOne(id);
  }
  // ... findAll, create, delete
}
```

`TourService` перевизначає `load` і `findAll`. Тур разом з готелями, містами й країнами вибирає один запит `createQueryBuilder`. `BookingService` перетворює `touristIds` на зв'язок ManyToMany.

### Controller і ResponseDTO

Контролер створює сервіс, отримує від нього сутність і повертає `ResponseDTO`:

```ts
// src/controllers/hotels/index.ts
export async function showHotel(req: Request, res: Response) {
  const hotel = await new HotelService().findOne(Number(req.params.id));
  res.customSuccess(200, 'Hotel found.', new HotelResponseDTO(hotel));
}

export async function createHotel(req: Request, res: Response) {
  const hotel = await new HotelService().create(req.body);
  res.customSuccess(201, 'Hotel successfully created.', new HotelResponseDTO(hotel));
}
```

`ResponseDTO` приймає сутність і копіює лише публічні поля:

```ts
// src/dto/HotelResponseDTO.ts
// cityId is not repeated: the city comes as a nested object together with its country.
export class HotelResponseDTO {
  id: number;
  name: string;
  description: string;
  phone: string;
  email: string;
  address: { city: string; street: string; house: number };
  city: { id: number; name: string; country: { id: number; name: string } };

  constructor(hotel: Hotel) {
    this.id = hotel.id;
    this.name = hotel.name;
    this.description = hotel.description;
    this.phone = hotel.phone;
    this.email = hotel.email;
    this.address = { city: hotel.address.city, street: hotel.address.street, house: hotel.address.house };
    this.city = {
      id: hotel.city.id,
      name: hotel.city.name,
      country: { id: hotel.city.country.id, name: hotel.city.country.name },
    };
  }
}
```

Що змінилося у відповідях порівняно з лабораторною №5:

- Зовнішні ключі, наприклад `cityId`, `tourOperatorId` і `managerId`, більше не дублюються. Пов'язаний запис приходить вкладеним об'єктом.
- Автор туру й менеджер бронювання є користувачами з таблиці `users`. `EmployeeResponseDTO` показує в них лише `id`, `name` і `email`. Хеш пароля, роль, мова й дати створення не потрапляють у відповідь.
- У турі поле `createdBy` тепер називається `author`, а `tourHotels` називається `hotels`. Тіло запиту теж використовує ключ `hotels`. Ключі `tourId` і `hotelId` з проміжної таблиці прибрано.
- Бронювання має поле `amountDue` із залишком до сплати. `BookingResponseDTO` обчислює його як `totalPrice - paidAmount` і не дає йому стати меншим за нуль. У базі цього поля немає.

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

Кожен із 55 запитів має тести. Частина тестів перевіряє вкладені дані зі зв'язаних таблиць. Після лабораторної №6 тести також перевіряють, що `ResponseDTO` не віддає внутрішні поля. Окремий тест перевіряє, що помилки 400 приходять від middleware. Runner запускає всю колекцію одним прогоном, і всі 94 тести проходять. Те саме можна перевірити з терміналу, коли API запущено:

```bash
npx newman run postman/Travel_Agency_API.postman_collection.json
```

## Скріншоти

Скріншоти з 01 по 08 зроблено в лабораторній №5, ще до `ResponseDTO`. Тому відповіді на них містять зовнішні ключі й поля `createdBy` і `tourHotels`. Скріншоти лабораторної №6 наведено в кінці розділу.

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

Runner запускає всю колекцію. Тоді проходили всі 87 тестів:

![Collection Runner](docs/screenshots/08-runner.png)

### Лабораторна №6

`POST /v1/clients` надсилає некоректні дані. Відповідь 400 повертає middleware `validatorCreateClient`, тому запит не доходить ні до контролера, ні до бази. Масив `errorsValidation` містить помилку кожного поля:

![400 Bad Request](docs/screenshots/09-validation-error.png)

`GET /v1/tours/11` повертає `TourResponseDTO`. Порівняно зі скріншотом 02 відповідь змінилася так:

- Полів `tourOperatorId` і `createdById` немає.
- Автор має лише `id`, `name` і `email`.
- Готелі лежать у полі `hotels` без ключів проміжної таблиці.

![TourResponseDTO](docs/screenshots/10-tour-response-dto.png)

`GET /v1/bookings/1` повертає `BookingResponseDTO`. Відповідь містить поле `amountDue` і не містить `clientId`, `tourDepartureId` і `managerId`:

![BookingResponseDTO](docs/screenshots/11-booking-response-dto.png)
