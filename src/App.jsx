import { useState } from 'react'
import './App.css'
import CourseForm from './components/CourseForm'
import CourseList from './components/CourseList'

function App() {
  const [courses, setCourses] = useState([])

  const handleAddCourse = (course) => {
    setCourses((prevCourses) => [...prevCourses, course])
  }

  const handleDeleteCourse = (id) => {
    setCourses((prev) => prev.filter((course) => course.id !== id))
  }

  return (
    <>
      <div className="mx-auto flex h-full items-center py-10">
        <div className="h-full px-4 md:w-xl w-xs lg:w-2xl py-6 mx-auto rounded-2xl bg-linear-to-r from-green-200 via-teal-400 to-cyan-600">
          <CourseForm onAddCourse={handleAddCourse} />
          <CourseList
            courses={courses}
            onDelete={handleDeleteCourse}
          />
          <p className="text-center text-xl font-bold mt-4">
            Your GPA: {calculateGPA(courses)}
          </p>
        </div>
      </div>
    </>
  )
}

export default App

const gradePoints = {
  'A+': 4.0,
  A: 4.0,
  'A-': 3.8,
  'B+': 3.4,
  B: 3.0,
  'B-': 2.8,
  'C+': 2.4,
  C: 2.0,
  'C-': 1.8,
  'D+': 1.4,
  D: 1.0,
  F: 0.0,
}

const calculateGPA = (courses) => {
  const totalCreditsHours = courses.reduce((sum, c) => sum + c.creditHours, 0)

  const totalGradePoints = courses.reduce(
    (sum, c) => sum + gradePoints[c.grade] * c.creditHours,
    0
  )

  return totalCreditsHours === 0
    ? 0
    : (totalGradePoints / totalCreditsHours).toFixed(2)
}
