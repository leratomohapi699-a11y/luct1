const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const reportsRouter = require('./routes/reports');
const authRouter = require('./routes/auth');
const dbInit = require('./db/init');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Initialize DB (creates file if not exists)
dbInit();

app.use('/api/auth', authRouter);
app.use('/api/reports', reportsRouter);
app.use('/api/auth', require('./routes/auth'));
app.use('/api/courses', require('./routes/courses'));
app.use('/api/classes', require('./routes/classes'));
app.use('/api/users', require('./routes/users'));


app.get('/', (req, res) => {
  res.json({ message: 'Faculty Reporting Backend running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
