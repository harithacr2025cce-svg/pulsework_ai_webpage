import express from 'express'
import {getStudents, update, patchwork} from '../Controller/students.js'

let route = express.Router()

route.get('/Students',getStudents)
route.put('/Students/:id',update)
route.patch('/Students/:id',patchwork)

export default route