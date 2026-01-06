const express = require('express');
const app = express();

const workers = [
    { id: 1, ad: 'Əli', yas: 20 },
    { id: 2, ad: 'Xəlil', yas: 20 },
    { id: 3, ad: 'Əziz', yas: 20 }
];

app.get('/workers', (req, res) => {
    res.json(workers);
});

app.listen(3000, () => {
    console.log("Server calisir.");
});