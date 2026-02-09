const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.static('public'));

// Custom middleware to check working hours
function checkWorkingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();
  
  // Check if it's Monday to Friday (1-5) and between 9 AM and 5 PM (9-17)
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // Proceed to the route
  } else {
    res.status(403).send(`
      <h1>Service Unavailable</h1>
      <p>Our website is only available during working hours (Monday to Friday, 9 AM to 5 PM).</p>
      <p>Current time: ${now.toLocaleString()}</p>
    `);
  }
}


app.use(checkWorkingHours);
app.get('/', (req, res) => {
  res.render('home');
});
app.get('/services', (req, res) => {
  res.render('services');
});
app.get('/contact', (req, res) => {
  res.render('contact');
});
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});