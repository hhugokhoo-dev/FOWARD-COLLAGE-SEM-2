const Course = require("../models/Course");
const Instructor = require("../models/Instructor");

exports.createCourse = async (req, res) => {
    const newCourse = new Course(req.body);
    await newCourse.save();

    const instructorId = req.body.instructor;

    const coursesTaughtByInstructor = await Course.find({ instructor: instructorId }); // Find all courses taught by same instructor
    const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses

    const instructor = await Instructor.findById(instructorId); // Find the instructor
    instructor.coursesTaught = numberOfCourses; // Update his number of courses taught based on latest number
    res.json(newCourse);
};

exports.updateCourse = async (req, res) => {
    const courseId = req.params.id;
    const course = await Course.findById(courseId);

    const { title, instructor: instructorId, startDate, endDate, subject, description, enrollmentCount } = req.body;

    if (title !== undefined) course.title = title;
    if (startDate !== undefined) course.startDate = startDate;
    if (endDate !== undefined) course.endDate = endDate;
    if (subject !== undefined) course.subject = subject;
    if (description !== undefined) course.description = description;
    if (enrollmentCount !== undefined) course.enrollmentCount = enrollmentCount;

    // if (instructorId !== undefined) course.instructor = instructor;
    if (instructorId !== undefined) course.instructor = instructorId;


    course.save();

    if (instructorId !== undefined) {
        const coursesTaughtByInstructor = await Course.find({ instructor: instructorId }); // Find all courses taught by same instructor
        const numberOfCourses = coursesTaughtByInstructor.length; // Get the number of courses

        const instructor = await Instructor.findById(instructorId); // Find the instructor
        instructor.coursesTaught = numberOfCourses; // Update his number of courses taught based on latest number
        await instructor.save()
    }
    res.json(course)
};
// find the bug 


exports.deleteCourse = async (req,res) =>{
  const courseId = req.params.id
  const deletedCourse = await Course.findByIdAndDelete(courseId)
  const remainingCourse = await Course.find()
const response ={ message: "Course deleted", deletedCourse:deletedCourse,
     remainingCourse: remainingCourse}
    // if (show ===     null) return res.status(404).json({ message: "Show not found" })
        // same anot   nothing
    // res.json({ message: "Show deleted" })
    res.json(response)

}

exports.getCourse = async (req,res) =>{
// const allShows = await Show.find()
  res.json(await Course.find())

}

exports.getCourseById = async (req,res) =>{
// const allShows = await Show.find()
res.json(await Course.findById(req.params.id) )

}