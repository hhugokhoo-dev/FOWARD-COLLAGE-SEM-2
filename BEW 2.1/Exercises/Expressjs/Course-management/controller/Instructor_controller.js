const Instructor = require ("../models/Instructor")

exports.createInstructor = async (req, res) =>{
    const newInstructor = new Instructor (req.body)
  await  newInstructor.save()
    res.json (newInstructor)
}

exports.updateInstructor = async (req, res) => {
  const instructorId = req.params.id
  const instructor = await Instructor.findById(instructorId)

      const {name, qualification, profile, coursesTaught}= req.body

    if(name !== undefined) instructor.name = name
    if(qualification !== undefined) instructor.qualification = qualification
    if(profile !== undefined) instructor.profile = profile
    if(coursesTaught !== undefined) instructor.courseTaught = coursesTaught

   instructor.save()
    res.json (instructor)
}


exports.deleteInstructor = async (req,res) =>{
  const instructorId = req.params.id
  const deletedInstructor = await Instructor.findByIdAndDelete(instructorId)
  const remainingInstructor = await Instructor.find()
const response ={ message: "Instructor deleted", deletedInstructor:deletedInstructor,
     remainingInstructor: remainingInstructor}
    // if (show ===     null) return res.status(404).json({ message: "Show not found" })
        // same anot   nothing
    // res.json({ message: "Show deleted" })
    res.json(response)

}

exports.getInstructor = async (req,res) =>{
// const allShows = await Show.find()
  res.json(await Instructor.find())

}

exports.getInstructorById = async (req,res) =>{
// const allShows = await Show.find()
res.json(await Instructor.findById(req.params.id) )

}