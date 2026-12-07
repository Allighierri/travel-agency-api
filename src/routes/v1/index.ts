import { Router } from 'express';

import auth from './auth';
import bookings from './bookings';
import carriers from './carriers';
import cities from './cities';
import clients from './clients';
import countries from './countries';
import hotels from './hotels';
import tourDepartures from './tourDepartures';
import tourists from './tourists';
import tourOperators from './tourOperators';
import tours from './tours';
import users from './users';

const router = Router();

router.use('/auth', auth);
router.use('/users', users);

router.use('/countries', countries);
router.use('/cities', cities);
router.use('/hotels', hotels);
router.use('/tour-operators', tourOperators);
router.use('/carriers', carriers);
router.use('/tours', tours);
router.use('/tour-departures', tourDepartures);
router.use('/clients', clients);
router.use('/tourists', tourists);
router.use('/bookings', bookings);

export default router;
