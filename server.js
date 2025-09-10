const express = require('express');
const app = express();
const path = require('path');
const dotenv = require('dotenv').config();
const expressLayouts = require('express-ejs-layouts');

const verifyRequestTime = (req, res, next) => {
    const currentTime = new Date();

    const requestTime = currentTime.getHours();
    const currentDay = currentTime.getDay();

    if (requestTime >= 9 && requestTime < 17 && currentDay !== 0 && currentDay !== 6) {
        next();
    } else {
        res.status(403).send('Access is allowed only during working hours (9 AM to 5 PM, Monday to Friday).');
    }
};

app.use(verifyRequestTime);
app.use(expressLayouts);

const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));



app.get('/', (req, res) => {
    res.render('index', { title: "Home" });
});

app.get('/services', (req, res) => {
    res.render('services', { title: "services" });
});

app.get('/contact', (req, res) => {
    res.render("contact", { title: "conatct" });
});

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`);

});