const express = require('express');
const jogoRoutes = require('./routes/jogoRoutes');
const jogadorRoutes = require('./routes/jogadorRoutes');
const pontuacaoRoutes = require('./routes/pontuacaoRoutes');

const app = express();
app.use(express.json());

app.use('/jogos', jogoRoutes); 
app.use('/jogadores', jogadorRoutes);
app.use('/', pontuacaoRoutes);

module.exports = app;