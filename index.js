const express = require('express');
const app = express();
const PORT = 3000;

const taskController = require('./controller/taskController');

app.use(express.json());

app.use('/tasks', taskController);

app.get('/', (req, res) => {
  res.send('Servidor funcionando correctamente ✅');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
