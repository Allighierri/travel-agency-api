import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateTravelAgency1796652514839 implements MigrationInterface {
  name = 'CreateTravelAgency1796652514839';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            CREATE TABLE "countries" (
                "id" SERIAL NOT NULL,
                "name" character varying(60) NOT NULL,
                CONSTRAINT "UQ_fa1376321185575cf2226b1491d" UNIQUE ("name"),
                CONSTRAINT "PK_b2d7006793e8697ab3ae2deff18" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "clients" (
                "id" SERIAL NOT NULL,
                "full_name" character varying(100) NOT NULL,
                "birth_date" date NOT NULL,
                "phone" character varying(15) NOT NULL,
                "email" character varying(254) NOT NULL,
                "notes" text NOT NULL DEFAULT '',
                "created_at" date NOT NULL DEFAULT ('now'::text)::date,
                CONSTRAINT "UQ_aa22377d7d3e794ae4cd39cd9e5" UNIQUE ("phone"),
                CONSTRAINT "UQ_b48860677afe62cd96e12659482" UNIQUE ("email"),
                CONSTRAINT "CHK_clients_created_at" CHECK ("created_at" > "birth_date"),
                CONSTRAINT "CHK_clients_phone" CHECK ("phone" ~ '^[0-9]+$'),
                CONSTRAINT "PK_f1ab7cf3a5714dbc6bb4e1c28a4" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "tourists" (
                "id" SERIAL NOT NULL,
                "full_name" character varying(100) NOT NULL,
                "birth_date" date NOT NULL,
                "gender" character varying(10) NOT NULL,
                "passport_data" character varying(10),
                "citizenship" character varying(100) NOT NULL,
                "notes" text NOT NULL DEFAULT '',
                CONSTRAINT "UQ_d506fa5aa4c39162296203602e6" UNIQUE ("passport_data"),
                CONSTRAINT "CHK_tourists_gender" CHECK ("gender" IN ('Male', 'Female', 'Other')),
                CONSTRAINT "PK_167cd41b3ff01ffddc35b70eff7" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "bookings" (
                "id" SERIAL NOT NULL,
                "client_id" integer NOT NULL,
                "tour_departure_id" integer NOT NULL,
                "manager_id" integer NOT NULL,
                "booking_date" TIMESTAMP NOT NULL DEFAULT now(),
                "total_price" numeric(12, 2) NOT NULL,
                "paid_amount" numeric(12, 2) NOT NULL DEFAULT '0',
                "notes" text NOT NULL DEFAULT '',
                "status" text NOT NULL DEFAULT 'new',
                CONSTRAINT "CHK_bookings_status" CHECK (
                    "status" IN (
                        'new',
                        'pending',
                        'confirmed',
                        'paid',
                        'partially_paid',
                        'cancelled',
                        'completed'
                    )
                ),
                CONSTRAINT "CHK_bookings_paid_amount" CHECK ("paid_amount" >= 0),
                CONSTRAINT "CHK_bookings_total_price" CHECK ("total_price" > 0),
                CONSTRAINT "PK_bee6805982cc1e248e94ce94957" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "carriers" (
                "id" SERIAL NOT NULL,
                "name" character varying(100) NOT NULL,
                "transport_type" character varying(50) NOT NULL,
                "phone" character varying(15) NOT NULL,
                "email" character varying(254) NOT NULL,
                "status" text NOT NULL DEFAULT 'active',
                "notes" text NOT NULL DEFAULT '',
                CONSTRAINT "CHK_carriers_status" CHECK ("status" IN ('active', 'not active')),
                CONSTRAINT "CHK_carriers_phone" CHECK ("phone" ~ '^[0-9]+$'),
                CONSTRAINT "PK_fe886e72b3d9f67da3ce70f4368" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "tour_departures" (
                "id" SERIAL NOT NULL,
                "tour_id" integer NOT NULL,
                "departure_date" date NOT NULL,
                "return_date" date NOT NULL,
                "price" numeric(12, 2) NOT NULL,
                "carrier_id" integer NOT NULL,
                CONSTRAINT "CHK_tour_departures_price" CHECK ("price" > 0),
                CONSTRAINT "CHK_tour_departures_dates" CHECK ("return_date" > "departure_date"),
                CONSTRAINT "PK_5499d53430d54ba9b6a0d902ca2" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "tour_operators" (
                "id" SERIAL NOT NULL,
                "name" character varying(100) NOT NULL,
                "phone" character varying(15) NOT NULL,
                "email" character varying(254) NOT NULL,
                "notes" text NOT NULL DEFAULT '',
                "address_city" character varying(100) NOT NULL,
                "address_street" character varying(100) NOT NULL,
                "address_house" smallint NOT NULL,
                CONSTRAINT "UQ_2838b627db6487953e147ac1601" UNIQUE ("phone"),
                CONSTRAINT "UQ_b84d3a924388b6c9cb20eef113b" UNIQUE ("email"),
                CONSTRAINT "UQ_tour_operators_address" UNIQUE (
                    "address_city",
                    "address_street",
                    "address_house"
                ),
                CONSTRAINT "CHK_tour_operators_phone" CHECK ("phone" ~ '^[0-9]+$'),
                CONSTRAINT "PK_4feef3124fab966a54526a3b399" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "tours" (
                "id" SERIAL NOT NULL,
                "tour_operator_id" integer NOT NULL,
                "created_by_id" integer NOT NULL,
                "name" character varying(100) NOT NULL,
                "description" text NOT NULL,
                "duration_days" integer NOT NULL,
                "base_price" numeric(12, 2) NOT NULL,
                CONSTRAINT "CHK_tours_base_price" CHECK ("base_price" > 0),
                CONSTRAINT "CHK_tours_duration_days" CHECK ("duration_days" > 0),
                CONSTRAINT "PK_2202ba445792c1ad0edf2de8de2" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "tour_hotels" (
                "tour_id" integer NOT NULL,
                "hotel_id" integer NOT NULL,
                "visit_order" smallint NOT NULL,
                CONSTRAINT "UQ_tour_hotels_visit_order" UNIQUE ("tour_id", "visit_order"),
                CONSTRAINT "CHK_tour_hotels_visit_order" CHECK ("visit_order" > 0),
                CONSTRAINT "PK_eed695025a272a6b8a8efac85df" PRIMARY KEY ("tour_id", "hotel_id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_2249a6d8e5951d9ee2502274ca" ON "tour_hotels" ("hotel_id")
        `);
    await queryRunner.query(`
            CREATE TABLE "hotels" (
                "id" SERIAL NOT NULL,
                "city_id" integer NOT NULL,
                "name" character varying(100) NOT NULL,
                "description" text NOT NULL,
                "phone" character varying(15) NOT NULL,
                "email" character varying(254) NOT NULL,
                "address_city" character varying(100) NOT NULL,
                "address_street" character varying(100) NOT NULL,
                "address_house" smallint NOT NULL,
                CONSTRAINT "UQ_30d048e1a4d30b057739a0ef69c" UNIQUE ("name"),
                CONSTRAINT "UQ_hotels_address" UNIQUE (
                    "address_city",
                    "address_street",
                    "address_house"
                ),
                CONSTRAINT "CHK_hotels_phone" CHECK ("phone" ~ '^[0-9]+$'),
                CONSTRAINT "PK_2bb06797684115a1ba7c705fc7b" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "cities" (
                "id" SERIAL NOT NULL,
                "country_id" integer NOT NULL,
                "name" character varying(100) NOT NULL,
                CONSTRAINT "PK_4762ffb6e5d198cfec5606bc11e" PRIMARY KEY ("id")
            )
        `);
    await queryRunner.query(`
            CREATE TABLE "booking_tourists" (
                "booking_id" integer NOT NULL,
                "tourist_id" integer NOT NULL,
                CONSTRAINT "PK_bb69b9943682a1fc3f5ed61a6e8" PRIMARY KEY ("booking_id", "tourist_id")
            )
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_c37d6278e25a414985f2a20c9c" ON "booking_tourists" ("booking_id")
        `);
    await queryRunner.query(`
            CREATE INDEX "IDX_b29aa350c6edc65d396c27c1ac" ON "booking_tourists" ("tourist_id")
        `);
    await queryRunner.query(`
            ALTER TABLE "bookings"
            ADD CONSTRAINT "FK_23096dca2f7a9d1505d0267d4c6" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bookings"
            ADD CONSTRAINT "FK_1d1caf0f6404ba63c6f2fa51557" FOREIGN KEY ("tour_departure_id") REFERENCES "tour_departures"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "bookings"
            ADD CONSTRAINT "FK_277b4927399eeb522166bf31fac" FOREIGN KEY ("manager_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tour_departures"
            ADD CONSTRAINT "FK_e25567e8840d94772a33fc26e77" FOREIGN KEY ("tour_id") REFERENCES "tours"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tour_departures"
            ADD CONSTRAINT "FK_93dbd486eff86def7db6155cc94" FOREIGN KEY ("carrier_id") REFERENCES "carriers"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tours"
            ADD CONSTRAINT "FK_add5c95fc39ad6bd615495be85a" FOREIGN KEY ("tour_operator_id") REFERENCES "tour_operators"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tours"
            ADD CONSTRAINT "FK_82e202efce99895039b41925b7f" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tour_hotels"
            ADD CONSTRAINT "FK_e2d4b58e1a2a1241fe11a176bd0" FOREIGN KEY ("tour_id") REFERENCES "tours"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "tour_hotels"
            ADD CONSTRAINT "FK_2249a6d8e5951d9ee2502274ca9" FOREIGN KEY ("hotel_id") REFERENCES "hotels"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "hotels"
            ADD CONSTRAINT "FK_7a841d270a1ef2ec9476110b7db" FOREIGN KEY ("city_id") REFERENCES "cities"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "cities"
            ADD CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b" FOREIGN KEY ("country_id") REFERENCES "countries"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
    await queryRunner.query(`
            ALTER TABLE "booking_tourists"
            ADD CONSTRAINT "FK_c37d6278e25a414985f2a20c9c2" FOREIGN KEY ("booking_id") REFERENCES "bookings"("id") ON DELETE CASCADE ON UPDATE CASCADE
        `);
    await queryRunner.query(`
            ALTER TABLE "booking_tourists"
            ADD CONSTRAINT "FK_b29aa350c6edc65d396c27c1acf" FOREIGN KEY ("tourist_id") REFERENCES "tourists"("id") ON DELETE NO ACTION ON UPDATE NO ACTION
        `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
            ALTER TABLE "booking_tourists" DROP CONSTRAINT "FK_b29aa350c6edc65d396c27c1acf"
        `);
    await queryRunner.query(`
            ALTER TABLE "booking_tourists" DROP CONSTRAINT "FK_c37d6278e25a414985f2a20c9c2"
        `);
    await queryRunner.query(`
            ALTER TABLE "cities" DROP CONSTRAINT "FK_4aa0d9a52c36ff93415934e2d2b"
        `);
    await queryRunner.query(`
            ALTER TABLE "hotels" DROP CONSTRAINT "FK_7a841d270a1ef2ec9476110b7db"
        `);
    await queryRunner.query(`
            ALTER TABLE "tour_hotels" DROP CONSTRAINT "FK_2249a6d8e5951d9ee2502274ca9"
        `);
    await queryRunner.query(`
            ALTER TABLE "tour_hotels" DROP CONSTRAINT "FK_e2d4b58e1a2a1241fe11a176bd0"
        `);
    await queryRunner.query(`
            ALTER TABLE "tours" DROP CONSTRAINT "FK_82e202efce99895039b41925b7f"
        `);
    await queryRunner.query(`
            ALTER TABLE "tours" DROP CONSTRAINT "FK_add5c95fc39ad6bd615495be85a"
        `);
    await queryRunner.query(`
            ALTER TABLE "tour_departures" DROP CONSTRAINT "FK_93dbd486eff86def7db6155cc94"
        `);
    await queryRunner.query(`
            ALTER TABLE "tour_departures" DROP CONSTRAINT "FK_e25567e8840d94772a33fc26e77"
        `);
    await queryRunner.query(`
            ALTER TABLE "bookings" DROP CONSTRAINT "FK_277b4927399eeb522166bf31fac"
        `);
    await queryRunner.query(`
            ALTER TABLE "bookings" DROP CONSTRAINT "FK_1d1caf0f6404ba63c6f2fa51557"
        `);
    await queryRunner.query(`
            ALTER TABLE "bookings" DROP CONSTRAINT "FK_23096dca2f7a9d1505d0267d4c6"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_b29aa350c6edc65d396c27c1ac"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_c37d6278e25a414985f2a20c9c"
        `);
    await queryRunner.query(`
            DROP TABLE "booking_tourists"
        `);
    await queryRunner.query(`
            DROP TABLE "cities"
        `);
    await queryRunner.query(`
            DROP TABLE "hotels"
        `);
    await queryRunner.query(`
            DROP INDEX "public"."IDX_2249a6d8e5951d9ee2502274ca"
        `);
    await queryRunner.query(`
            DROP TABLE "tour_hotels"
        `);
    await queryRunner.query(`
            DROP TABLE "tours"
        `);
    await queryRunner.query(`
            DROP TABLE "tour_operators"
        `);
    await queryRunner.query(`
            DROP TABLE "tour_departures"
        `);
    await queryRunner.query(`
            DROP TABLE "carriers"
        `);
    await queryRunner.query(`
            DROP TABLE "bookings"
        `);
    await queryRunner.query(`
            DROP TABLE "tourists"
        `);
    await queryRunner.query(`
            DROP TABLE "clients"
        `);
    await queryRunner.query(`
            DROP TABLE "countries"
        `);
  }
}
