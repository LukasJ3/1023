const Course = require('./Courses.js');

const createCourse = async (req, res) => {
    try {
const { title, teacher } = req.body;

if (!title || !teacher) {
    return res.status(400).json({ message: 'All fields are required' });
    }

const result = await Course.create({ title, teacher });

res.status(200).json({ message: "record created", data: result });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "error" });
    }
};
module.exports = { createCourse };

const getallrecords = async (req, res) => {
    try {
        const mycoursesfromdb = await Course.find({});
if (mycoursesfromdb.length === 0) {
    return res.status(404).json({ message: "no records found in DB" });
}
res.status(200).json({ data: mycoursesfromdb });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "internal server error" });
    }
};

module.exports = { createCourse, getallrecords };
        