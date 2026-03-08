const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

let patients = [];
let id = 1;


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


app.listen(3000, () => {

    console.log("Server running at http://localhost:3000");

});
