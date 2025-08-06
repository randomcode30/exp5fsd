const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Student = require('./Models/Student');

const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/studentDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

app.set('view engine', 'hbs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));


app.post('/add-student', async (req, res) => {
  const { name, email, usn } = req.body;
  await Student.create({ name, email, usn });
  res.redirect('/students');
});


app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.render('students', { students });
});


app.post('/delete/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.redirect('/students');
});


app.get('/edit/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.send(`
    <h1>Edit Student</h1>
    <form action="/update/${student._id}" method="POST">
      Name: <input name="name" value="${student.name}" required><br>
      Email: <input name="email" value="${student.email}" required><br>
      Usn: <input name="usn" value="${student.usn}" required><br>
      <button type="submit">Update</button>
    </form>
  `);
});


app.post('/update/:id', async (req, res) => {
  const { name, email, usn } = req.body;
  await Student.findByIdAndUpdate(req.params.id, { name, email, usn });
  res.redirect('/students');
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
