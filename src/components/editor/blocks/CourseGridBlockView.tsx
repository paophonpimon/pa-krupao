import { Link } from 'react-router-dom'
import type { CourseGridBlockData } from '../../../types/editor'

type CourseGridBlockViewProps = {
  data: CourseGridBlockData
  isEditMode?: boolean
}

export function CourseGridBlockView({ data, isEditMode }: CourseGridBlockViewProps) {
  const columnsClass = `grid-cols-${data.columns || 2}`

  return (
    <section className="studio-block-card editor-coursegrid-block">
      <div className="editor-block-header-text">
        <h2 className="editor-block-title">{data.sectionTitle || 'ห้องเรียนของฉัน'}</h2>
        {data.sectionSubtitle && <p className="editor-block-desc">{data.sectionSubtitle}</p>}
      </div>

      {data.courses && data.courses.length > 0 ? (
        <div className={`editor-course-grid ${columnsClass}`}>
          {data.courses.map((course) => (
            <Link
              key={course.id}
              to={isEditMode ? '#' : course.link || '/classrooms'}
              onClick={(e) => isEditMode && e.preventDefault()}
              className={`bento-card bento-course-card course-card-rich compact ${course.accent || 'pink'}`}
            >
              <div className="course-rich-banner">
                <div className="course-rich-banner-top">
                  <span className="course-rich-cat">{course.room || 'มัธยมศึกษา'}</span>
                  <span className="course-rich-code">{course.code}</span>
                </div>
                <div className="course-rich-title-row">
                  <span className="course-rich-symbol" aria-hidden="true">
                    {course.symbol || 'ท'}
                  </span>
                  <h3>{course.title}</h3>
                </div>
              </div>
              <div className="bento-course-foot">
                <span>{course.room || 'มัธยมศึกษา'}</span>
                <strong>เข้าห้องเรียน ›</strong>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="editor-empty-placeholder">
          <span className="placeholder-icon">📚</span>
          <h3>ยังไม่มีรายวิชาในกล่องนี้</h3>
          <p>
            กดปุ่ม <strong>⚙ ตั้งค่า</strong> เพื่อเพิ่มการ์ดห้องเรียนใหม่
          </p>
        </div>
      )}
    </section>
  )
}
