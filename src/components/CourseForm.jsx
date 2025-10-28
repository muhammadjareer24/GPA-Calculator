import { useState } from 'react'
import { cn } from '../lib/utils'

const CourseForm = ({ onAddCourse }) => {
  const [courseName, setCourseName] = useState('')
  const [creditHours, setCreditHours] = useState('')
  const [grade, setGrade] = useState('')

  const gradeOptions = [
    'A+',
    'A',
    'A-',
    'B+',
    'B',
    'B-',
    'C+',
    'C',
    'C-',
    'D',
    'F',
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    const newCourse = {
      id: Date.now(),
      name: courseName,
      creditHours: Number(creditHours),
      grade: grade,
    }

    setCourseName('')
    setCreditHours('')
    setGrade('')

    onAddCourse(newCourse)
  }

  return (
    <form
      className=""
      onSubmit={handleSubmit}
    >
      <h1 className="text-center text-2xl md:text-4xl text-white font-bold tracking-tight mb-2 md:mb-4">
        GPA Calculator
      </h1>
      <p className="text-center text-lg md:text-xl text-black/80 font-semibold tracking-tight">
        Track your academic performance with ease!
      </p>

      <div className="mx-auto my-12 flex max-w-md flex-col gap-6">
        <Group>
          {/* Course Name */}
          <div className="flex flex-col md:flex-1 md:gap-1 ">
            <label className="font-semibold text-lg">Course Name</label>
            <Input
              type="text"
              value={courseName}
              placeholder="Course Name"
              required
              autoFocus
              onChange={(e) => setCourseName(e.target.value)}
            />
          </div>

          {/* Grade */}
          <div className="flex flex-col md:mx-4 md:w-28 md:gap-1">
            <label className="font-semibold text-lg">Grade</label>

            {/* Select wrapper */}
            <select
              required
              className={cn(
                'shadow-input rounded-md bg-white px-3 py-2 text-sm transition-all duration-200 placeholder:text-gray-400/80 focus:border focus:border-gray-300 focus:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-2 text-black'
              )}
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            >
              <option
                value=""
                disabled
                className="text-gray-400 "
              >
                Grade
              </option>
              {gradeOptions.map((option) => (
                <option
                  className=""
                  key={option}
                  value={option}
                >
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Credit Hours */}
          <div className="flex flex-col md:gap-1">
            <label className="font-semibold text-lg">Credit Hours</label>
            <Input
              className="md:w-32"
              type="number"
              value={creditHours}
              placeholder="Credit Hours"
              required
              min="1"
              onChange={(e) => setCreditHours(e.target.value)}
            />
          </div>
        </Group>

        <button
          className={cn(
            'cursor-pointer rounded-md bg-black px-3 py-2 text-white transition-all duration-200 hover:-translate-y-0.5 hover:border hover:border-black hover:bg-transparent hover:text-black active:scale-95 w-full'
          )}
          type="submit"
        >
          Add Course
        </button>
      </div>
    </form>
  )
}

export default CourseForm

const Group = ({ children }) => {
  return (
    <div className="flex gap-y-2 md:gap-y-0 justify-center flex-col md:flex-row">
      {children}
    </div>
  )
}

const Input = ({ className, ...props }) => {
  return (
    <input
      className={cn(
        'shadow-input rounded-md bg-white px-3 py-2 text-sm transition-all duration-200 placeholder:text-black focus:border focus:border-gray-300 focus:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-gray-400 focus:ring-offset-2',
        'w-full ',
        className
      )}
      {...props}
    />
  )
}
