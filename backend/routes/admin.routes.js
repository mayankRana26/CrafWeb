import { Router } from 'express'
import Blog from '../models/blog.model.js'
import { protect } from '../controllers/auth.controller.js'
import { overview } from '../controllers/overview.controller.js'
import leads from './lead.routes.js'
import clients from './client.routes.js'
import projects from './project.routes.js'
import payments from './payment.routes.js'
import admissions from './admission.routes.js'
import students from './student.routes.js'
import courses from './course.routes.js'
import blogs from './blog.routes.js'
import jobs from './job.routes.js'
import applications from './application.routes.js'
import products from './product.routes.js'
import team from './team.routes.js'
import reviews from './review.routes.js'
import settings from './setting.routes.js'
const router = Router()
router.use(protect)
router.get('/overview', overview)
router.use('/leads', leads)
router.use('/clients', clients)
router.use('/projects', projects)
router.use('/payments', payments)
router.use('/admissions', admissions)
router.use('/students', students)
router.use('/courses', courses)
router.get('/blog-options', async (req,res)=>{const [authors,categories]=await Promise.all([Blog.distinct('author'),Blog.distinct('category')]);res.json({authors,categories})})
router.use('/blogs', blogs)
router.use('/jobs', jobs)
router.use('/applications', applications)
router.use('/products', products)
router.use('/team', team)
router.use('/reviews', reviews)
router.use('/settings', settings)
export default router
