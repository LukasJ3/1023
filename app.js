const express = require('express');
const app = express();
const mongoose = require('mongoose');
app.use(express.json());
// mongodb+srv://lukasjasaitis06_db_user:IjShT3LXzwCKlFIQ@cluster0.f2gjmgq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
mongoose.connect("mongodb+srv://lukasjasaitis06_db_user:IjShT3LXzwCKlFIQ@cluster0.f2gjmgq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
.then(() => console.log("Connected to DB"))
.catch((error) => console.log(error));
////////////////////////////////////////////


const { createCourse, getallrecords } = require('./coursesControler.js');

app.post('/courses', createCourse);
app.get('/allcourses', getallrecords);
////////////////////////////////////////////
app.listen(5050, () => console.log("Server is running on port 5050"));

