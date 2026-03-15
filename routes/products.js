const express = require('express')
const router = express.Router({})
const products = require('../controllers/products')

router.route('/static')
.get(products.getAllProductsStatic)

router.route('/')
.get(products.getAllProducts)

module.exports = router