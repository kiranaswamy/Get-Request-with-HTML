const express = require('express');

const app = express();

const usersRouter = require('./routes/userRoutes')
const productsRouter = require('./routes/productRoutes')
const cartsRouter = require('./routes/cartRoutes')

app.use('/users',usersRouter);
app.use('/products',productsRouter);
app.use('/carts',cartsRouter);


app.listen(3000,()=>{
   console.log('server is running on port 3000')
})