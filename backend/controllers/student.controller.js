import Student from '../models/student.model.js'
import { handlers } from './crud.js'
export default handlers('students', Student)
