import express from 'express'
import { login,register,profile } from '../Controller/register.js'
import { verify } from '../middleware/Verify.js';
import { rolebase } from '../middleware/rolebase.js';

let router=express.Router();
// console.log("User routes loaded")
router.post('/admin',rolebase('admin'),register)
router.get('/home',rolebase('admin','student','staff'),login)
router.get('/profile',verify,rolebase('admin','student','staff'),profile)

export default router
