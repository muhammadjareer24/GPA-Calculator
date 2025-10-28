import { BiTrash } from 'react-icons/bi'
import { cn } from '../lib/utils'

const CourseList = ({ courses, onDelete }) => {
  if (courses.length === 0) {
    return (
      <p className="text-center text-gray-600 mt-6">
        No courses added yet. Add one above!
      </p>
    )
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <table className="w-full border-collapse rounded-md overflow-hidden shadow-md">
        <thead className="bg-white">
          <tr className="text-left">
            <th className="p-2">Course</th>
            <th className="p-2">Grade</th>
            <th className="p-2">Credit Hrs</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr
              key={course.id}
              className="border-neutral-300 hover:bg-neutral-300/70 backdrop-blur-lg hover:text-white transition-colors duration-200"
            >
              <td className="p-2">{course.name}</td>
              <td className="p-2">{course.grade}</td>
              <td className="p-2">{course.creditHours}</td>
              <td className="p-2">
                <TrashBtn
                  onClick={() => onDelete(course.id)}
                  className=""
                >
                  <BiTrash size={18} />
                </TrashBtn>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CourseList

const TrashBtn = ({ className, ...props }) => {
  return (
    <button
      {...props}
      className={cn(
        'bg-transparent border-1 border-white rounded-full px-1 text-white py-1 hover:text-red-500 hover:border-red-500 transition-colors duration-200',
        className
      )}
    >
      <BiTrash size={15} />
    </button>
  )
}
