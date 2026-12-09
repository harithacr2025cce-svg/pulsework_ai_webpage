
import express from 'express';

import {
    adduser,
    users,
    singleuser,
    updateuser,
    deleteuser
} from '../Controller/users.js';

const router = express.Router();

router.post('/adduser', adduser);
router.get('/users', users);
router.get('/users/:id', singleuser);
router.put('/users/:id', updateuser);
router.delete('/users/:id', deleteuser);

export default router;
