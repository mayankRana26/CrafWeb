import Product from '../models/product.model.js'
import { handlers } from './crud.js'
export default handlers('products', Product)
