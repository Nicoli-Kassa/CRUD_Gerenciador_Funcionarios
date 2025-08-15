import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let employees = []; 
let id = 1;

// BUSCA EMPLOYEES
app.get('/employees', (req, res) => {
    res.json(employees);
});

// ADICIONA UM NOVO EMPLOYEE
app.post('/employees',(req,res) => {
    const newEmployee = {
        id: id++,
        employee: req.body.employee,
        position: req.body.position,
        status: req.body.status
    };
    employees.push(newEmployee);
    res.json(newEmployee);
});

// EXCLUI UM EMPLOYEE
app.delete('/employees/:id', (req, res) => {
    employees = employees.filter(employee => employee.id !== parseInt(req.params.id));
    res.json({ message: 'Employee deleted' });
});

// INICIA O SERVIDOR
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
