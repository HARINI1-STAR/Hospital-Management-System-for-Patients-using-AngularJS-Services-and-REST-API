const express = require("express");
const path = require("path");

const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

// Serve static files from the Angular dist folder
app.use(express.static(path.join(__dirname, 'dist/hms-angular')));

let patients = [
    { id: 1, name: "kumar", age: 22, gender: "Male" }
];
let id = 2;

/* Get all patients */
app.get("/patients", (req, res) => {
    res.json(patients);
});

/* Add patient */
app.post("/patients", (req, res) => {
    const patient = {
        id: id++,
        name: req.body.name,
        age: req.body.age,
        gender: req.body.gender
    };
    patients.push(patient);
    res.json(patient);
});

// All other routes should redirect to the index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist/hms-angular/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
