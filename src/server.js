const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const mainRouter = require('./routes/main.routes');

const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use('/api', mainRouter);

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}-port`);
});