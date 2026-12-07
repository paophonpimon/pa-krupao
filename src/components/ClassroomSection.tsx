import { Link } from 'react-router-dom'
import { featuredClassrooms } from '../data/classrooms'
import ClassroomCard from './ClassroomCard'

function ClassroomSection() {
  return (
    <section className="classroom-section" id="classrooms" aria-labelledby="classroom-title">
      <div className="section-heading">
        <h2 id="classroom-title">ห้องเรียนของฉัน</h2>
        <Link to="/classrooms">
          ดูทั้งหมด <span aria-hidden="true">›</span>
        </Link>
      </div>
      <div className="classroom-grid">
        {featuredClassrooms.map((classroom) => (
          <ClassroomCard classroom={classroom} key={classroom.id} />
        ))}
      </div>
    </section>
  )
}

export default ClassroomSection
