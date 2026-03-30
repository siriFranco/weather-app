// src/app.js
const express = require('express');
const app = express();

const weatherRoutes = require('./routes/weatherRoutes');

app.use('/api', weatherRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});