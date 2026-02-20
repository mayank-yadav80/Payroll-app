const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const app = express();
const fileHandler = require('./modules/fileHandler');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(methodOverride('_method')); // enables PATCH & DELETE

// Dashboard
app.get('/', async (req, res) => {
  const employees = await fileHandler.read();
  res.render('index', { employees });
});
app.get('/search', async (req, res) => {
  const { q } = req.query;
  const employees = await fileHandler.read();
  const filtered = employees.filter(emp =>
    emp.name.toLowerCase().includes(q.toLowerCase()) ||
    emp.department.toLowerCase().includes(q.toLowerCase())
  );
  res.render('index', { employees: filtered });
});

// Add Employee Form
app.get('/add', (req, res) => {
  res.render('add');
});

app.post('/add', async (req, res) => {
  let { name, department, salary, gender, startDate, profileImage } = req.body;
  salary = Number(salary);

  if (!name || salary < 0) return res.redirect('/add');

  const employees = await fileHandler.read();
  const newEmployee = {
    id: Date.now(),
    name,
    department,
    salary,
    gender,
    startDate,
    profileImage: profileImage || 'default.png'
  }
  employees.push(newEmployee);
  await fileHandler.write(employees);
  res.redirect('/');
});

// Delete Employee
app.delete('/delete/:id', async (req, res) => {
  const employees = await fileHandler.read();
  const updated = employees.filter(emp => emp.id != req.params.id);
  await fileHandler.write(updated);
  res.redirect('/');
});

// Edit Employee Form
app.get('/edit/:id', async (req, res) => {
  const employees = await fileHandler.read();
  const employee = employees.find(emp => emp.id == req.params.id);
  res.render('edit', { employee });
});

// Update Employee
app.patch('/edit/:id', async (req, res) => {
  let { name, department, salary, gender, startDate, profileImage } = req.body;
  salary = Number(salary);

  const employees = await fileHandler.read();
  const index = employees.findIndex(emp => emp.id == req.params.id);

  if (index !== -1) {
    employees[index] = {
      ...employees[index],
      name,
      department,
      salary,
      gender,
      startDate,
      profileImage
    };
    await fileHandler.write(employees);
    res.redirect('/');
  } else {
    res.status(404).send("Employee not found");
  }
});


app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
})
