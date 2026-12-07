import { Link } from 'react-router-dom'
import type { Classroom } from '../data/classrooms'

type ClassroomCardProps = {
  classroom: Classroom
}

function ClassroomCard({ classroom }: ClassroomCardProps) {
  return (
    <article className={`classroom-card ${classroom.accent}`}>
      <div className="classroom-cover">
        <div className="cover-placeholder" aria-label="ตำแหน่งสำหรับรูปปกห้องเรียน">
          <span>{classroom.symbol}</span>
        </div>
        <div className="classroom-details">
          <h3>{classroom.title}</h3>
          <p>{classroom.code}</p>
          <span>{classroom.room}</span>
        </div>
      </div>
      <div className="classroom-footer">
        <span>นักเรียน {classroom.students} คน</span>
        <Link to={`/classrooms/${classroom.id}`}>
          เข้าห้องเรียน <span aria-hidden="true">›</span>
        </Link>
      </div>
    </article>
  )
}

export default ClassroomCard
