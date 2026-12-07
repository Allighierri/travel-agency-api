import { MigrationInterface, QueryRunner } from 'typeorm';

// A part of the course database data (data.sql). Users 1 and 2 from SeedUsers act as employees.
export class SeedTravelAgency1796652600000 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      INSERT INTO countries (name) VALUES
      ('Туреччина'), ('Єгипет'), ('Іспанія'), ('Греція'), ('Чорногорія'),
      ('Італія'), ('Болгарія'), ('Хорватія'), ('Кіпр'), ('ОАЕ')
    `);

    await queryRunner.query(`
      INSERT INTO cities (country_id, name) VALUES
      (1, 'Анталія'), (1, 'Аланія'), (2, 'Шарм-еш-Шейх'), (2, 'Хургада'), (3, 'Барселона'), (4, 'Крит'),
      (5, 'Будва'), (6, 'Ріміні'), (7, 'Сонячний Берег'), (10, 'Дубай'), (8, 'Спліт'), (9, 'Пафос')
    `);

    await queryRunner.query(`
      INSERT INTO hotels (city_id, name, address_city, address_street, address_house, description, phone, email) VALUES
      (1, 'Sun Palace Resort', 'Анталія', 'Лара', 1, 'Курортний готель з пляжем', '902421110001', 'hotel1@mail.com'),
      (2, 'Golden Bay Hotel', 'Аланія', 'Ataturk Cd', 15, 'Сімейний готель', '902421110002', 'hotel2@mail.com'),
      (3, 'Coral Sea Hotel', 'Шарм-еш-Шейх', 'Набк Бей', 12, 'Готель для дайвінгу', '201001110002', 'hotel3@mail.com'),
      (4, 'Red Lagoon Resort', 'Хургада', 'Beach Road', 7, 'Готель з басейном', '01001110003', 'hotel4@mail.com'),
      (5, 'Barcelona Plaza', 'Барселона', 'Carrer de Marina', 25, 'Міський готель', '34931110003', 'hotel5@mail.com'),
      (6, 'Cretan Pearl', 'Крит', 'Heraklion Beach Road', 3, 'Готель для сімей', '30281110005', 'hotel6@mail.com'),
      (7, 'Adriatic Blue', 'Будва', 'Slovenska Obala', 8, 'Готель біля моря', '382331110004', 'hotel7@mail.com'),
      (8, 'Rimini Coast Hotel', 'Ріміні', 'Via del Mare', 22, 'Готель біля узбережжя', '90541110006', 'hotel8@mail.com'),
      (9, 'Sunny Beach Club', 'Сонячний Берег', 'Central Alley', 4, 'Курортний готель', '359551110007', 'hotel9@mail.com'),
      (10, 'Desert Pearl Dubai', 'Дубай', 'Jumeirah Road', 18, 'Преміум готель', '97141110008', 'hotel10@mail.com'),
      (11, 'Split Seaside Hotel', 'Спліт', 'Obala', 20, 'Відпочинок на узбережжі Хорватії', '385211110011', 'hotel11@mail.com'),
      (12, 'Paphos Bay Hotel', 'Пафос', 'Poseidonos', 30, 'Пляжний відпочинок на Кіпрі', '357261110012', 'hotel12@mail.com')
    `);

    await queryRunner.query(`
      INSERT INTO tour_operators (name, phone, email, address_city, address_street, address_house, notes) VALUES
      ('Сонячні Мандри', '380441110101', 'info@suntravels.ua', 'Київ', 'Хрещатик', 10, 'Надійний партнер по середземноморських напрямках'),
      ('Світ Турів', '380442220202', 'office@worldtours.ua', 'Львів', 'Площа Ринок', 5, 'Спеціалізується на сімейному відпочинку'),
      ('Море й Пісок', '380443330303', 'sales@seasand.ua', 'Одеса', 'Дерибасівська', 18, 'Активно працює з Єгиптом і Туреччиною'),
      ('Глобал Тревел', '380444440404', 'contact@globaltravel.ua', 'Дніпро', 'Яворницького', 20, 'Європейські автобусні тури'),
      ('Альянс Тур', '380445550505', 'mail@alliancetour.ua', 'Харків', 'Сумська', 7, 'Пакетні тури для пар'),
      ('Відпустка Плюс', '380446660606', 'info@holidayplus.ua', 'Запоріжжя', 'Соборний', 44, 'Сезонні акції'),
      ('Мандрівник', '380447770707', 'team@mandrivnyk.ua', 'Вінниця', 'Соборна', 11, 'Індивідуальні підбори турів'),
      ('Океан Тур', '380448880808', 'office@oceantour.ua', 'Полтава', 'Європейська', 9, 'Морські курорти'),
      ('Експрес Вояж', '380449990909', 'sales@voyage.ua', 'Черкаси', 'Шевченка', 77, 'Швидке оформлення документів'),
      ('Преміум Тур Сервіс', '380440001010', 'vip@premiumtour.ua', 'Київ', 'Велика Васильківська', 50, 'VIP-обслуговування')
    `);

    await queryRunner.query(`
      INSERT INTO carriers (name, transport_type, phone, email, status, notes) VALUES
      ('SkyUp Airlines', 'Літак', '380444000001', 'support@skyup.aero', 'active', 'Регулярні чартерні рейси'),
      ('Turkish Airlines', 'Літак', '380444000002', 'kyiv@thy.com', 'not active', 'Міжнародний авіаперевізник'),
      ('Intercity Travel Bus', 'Автобус', '380444000003', 'info@intercitybus.ua', 'not active', 'Автобусні перевезення по Європі'),
      ('Pegasus Airlines', 'Літак', '380444000004', 'help@pegasus.com', 'active', 'Лоукост для відпочинкових турів'),
      ('Wizz Air', 'Літак', '380444000005', 'contact@wizzair.com', 'active', 'Бюджетні авіаперельоти'),
      ('Blue Sea Transfer', 'Трансфер', '380444000006', 'service@bluesea.ua', 'active', 'Групові трансфери'),
      ('Mediterranean Bus', 'Автобус', '380444000007', 'office@medbus.eu', 'active', 'Маршрути по Балканах'),
      ('Aegean Airlines', 'Літак', '380444000008', 'support@aegeanair.com', 'active', 'Рейси до Греції'),
      ('Emirates', 'Літак', '380444000009', 'uae@emirates.com', 'active', 'Напрямки до ОАЕ'),
      ('Sun Shuttle', 'Трансфер', '380444000010', 'dispatch@sunshuttle.ua', 'active', 'Трансфери аеропорт-готель')
    `);

    await queryRunner.query(`
      INSERT INTO tours (tour_operator_id, created_by_id, name, description, duration_days, base_price) VALUES
      (1, 1, 'Анталія All Inclusive 7 ночей', 'Пляжний відпочинок в Анталії та Аланії', 7, 28500.00),
      (1, 2, 'Аланія для всієї родини', 'Сімейний відпочинок', 7, 25900.00),
      (3, 1, 'Шарм-еш-Шейх кораловий риф', 'Пляжний відпочинок та екскурсія у стародавній монастир', 8, 24800.00),
      (3, 1, 'Хургада сонце і море', 'Відпочинок у Хургаді', 7, 23200.00),
      (2, 1, 'Барселона міські канікули', 'Міські прогулянки та відвідування монастиря поблизу Барселони', 5, 31900.00),
      (2, 2, 'Крит сімейний релакс', 'Відпочинок на Криті, монастирі острова та їхня історія', 10, 34200.00),
      (4, 1, 'Будва літня відпустка', 'Екскурсія до монастирського комплексу біля узбережжя', 7, 22100.00),
      (5, 1, 'Ріміні морський бриз', 'Прогулянка монастирською територією та відпочинок біля моря', 6, 27600.00),
      (6, 2, 'Болгарія доступний відпочинок', 'Відвідування монастирів і знайомство з місцевою культурою', 7, 19800.00),
      (10, 1, 'Дубай преміум відпочинок', 'Преміум відпочинок в ОАЕ', 6, 45800.00),
      (2, 1, 'Середземноморський маршрут: Іспанія — Італія — Хорватія', 'Барселона, Ріміні та Спліт в одній подорожі', 12, 62000.00),
      (4, 2, 'Балканський маршрут: Чорногорія — Хорватія — Болгарія', 'Будва, Спліт та Сонячний Берег в одній подорожі', 11, 55000.00)
    `);

    await queryRunner.query(`
      INSERT INTO tour_hotels (tour_id, hotel_id, visit_order) VALUES
      (1, 1, 1), (1, 2, 2), (2, 2, 1), (3, 3, 1), (3, 4, 2), (4, 4, 1), (5, 5, 1), (6, 6, 1), (7, 7, 1),
      (8, 8, 1), (9, 9, 1), (10, 10, 1), (11, 5, 1), (11, 8, 2), (11, 11, 3), (12, 7, 1), (12, 11, 2), (12, 9, 3)
    `);

    await queryRunner.query(`
      INSERT INTO tour_departures (tour_id, departure_date, return_date, price, carrier_id) VALUES
      (1, '2026-07-10', '2026-07-17', 29500.00, 1),
      (2, '2026-07-12', '2026-07-19', 26600.00, 2),
      (3, '2026-07-15', '2026-07-23', 25500.00, 1),
      (4, '2026-07-18', '2026-07-25', 23900.00, 4),
      (5, '2026-09-01', '2026-09-06', 32900.00, 2),
      (6, '2026-08-18', '2026-08-28', 34900.00, 8),
      (7, '2026-07-20', '2026-07-27', 22800.00, 3),
      (8, '2026-08-05', '2026-08-11', 28400.00, 5),
      (9, '2026-07-25', '2026-08-01', 20500.00, 7),
      (10, '2026-10-03', '2026-10-09', 47200.00, 9),
      (11, '2027-04-15', '2027-04-27', 64000.00, 5),
      (12, '2027-06-15', '2027-06-26', 57000.00, 7)
    `);

    await queryRunner.query(`
      INSERT INTO clients (full_name, birth_date, phone, email, notes, created_at) VALUES
      ('Іваненко Олена Сергіївна', '1990-04-12', '380671112233', 'olena.ivanenko@gmail.com', 'Шукає сімейний відпочинок біля моря', '2026-01-15'),
      ('Петренко Андрій Миколайович', '1985-09-03', '380672223344', 'andriy.petrenko@gmail.com', 'Надає перевагу готелям 5 зірок', '2026-02-02'),
      ('Ковальчук Марія Олегівна', '1995-07-21', '380673334455', 'm.kovalchuk@gmail.com', 'Хоче тур з мінімальними пересадками', '2026-03-11'),
      ('Шевченко Дмитро Ігорович', '1992-11-17', '380674445566', 'd.shevchenko@gmail.com', 'Подорожує з дитиною', '2026-04-08'),
      ('Бондар Ірина Павлівна', '1988-05-06', '380675556677', 'i.bondar@gmail.com', 'Цікавить раннє бронювання', '2026-02-18')
    `);

    await queryRunner.query(`
      INSERT INTO tourists (full_name, birth_date, gender, passport_data, citizenship, notes) VALUES
      ('Іваненко Олена Сергіївна', '1990-04-12', 'Female', 'ER123456', 'Україна', 'Основний турист'),
      ('Іваненко Максим Олексійович', '2015-06-18', 'Male', 'CH987654', 'Україна', 'Дитина'),
      ('Петренко Андрій Миколайович', '1985-09-03', 'Other', 'MK456789', 'Україна', 'Подорожує сам'),
      ('Ковальчук Марія Олегівна', '1995-07-21', 'Female', 'AN654321', 'Україна', 'Турист'),
      ('Шевченко Дмитро Ігорович', '1992-11-17', 'Male', 'BT112233', 'Україна', 'Основний турист'),
      ('Шевченко Софія Дмитрівна', '2018-03-02', 'Female', 'DT445566', 'Україна', 'Дитина'),
      ('Бондар Ірина Павлівна', '1988-05-06', 'Female', 'KR778899', 'Україна', 'Подорожує з чоловіком'),
      ('Бондар Павло Сергійович', '1986-02-11', 'Male', 'KR998877', 'Україна', 'Супутній турист')
    `);

    await queryRunner.query(`
      INSERT INTO bookings (client_id, tour_departure_id, manager_id, booking_date, total_price, paid_amount, notes, status) VALUES
      (1, 1, 1, '2026-05-25 12:00:00', 59000.00, 10000.00, 'Часткова передплата', 'partially_paid'),
      (2, 2, 2, '2026-05-26 15:20:00', 26600.00, 26600.00, 'Оплачено повністю', 'paid'),
      (3, 3, 1, '2026-05-27 10:45:00', 25500.00, 0.00, 'Очікує договір', 'new'),
      (4, 4, 2, '2026-05-28 09:15:00', 47800.00, 47800.00, 'Сімейний тур', 'confirmed'),
      (5, 5, 1, '2026-05-29 13:00:00', 65800.00, 5000.00, 'Передплата внесена', 'pending')
    `);

    await queryRunner.query(`
      INSERT INTO booking_tourists (booking_id, tourist_id) VALUES
      (1, 1), (1, 2), (2, 3), (3, 4), (4, 5), (4, 6), (5, 7), (5, 8)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `TRUNCATE booking_tourists, bookings, tourists, clients, tour_departures, tour_hotels, tours,
        carriers, tour_operators, hotels, cities, countries RESTART IDENTITY`,
    );
  }
}
