const express = require('express')

const app = express()

app.get('/busca', (req, res) => {
    res.send('Render Funcionou')
})

app.listen(3000, () => {
    console.log('Servidor subiu')
})