import { Link } from 'react-router-dom'
import { SubpageHero } from '../components/bento/SubpageHero'
import { PageExtraBlocks } from '../components/editor/PageExtraBlocks'
import { PA_PROFILE, PA_ROUND_META } from '../data/paData'

function AboutPage({ hideExtraBlocks = false }: { hideExtraBlocks?: boolean }) {
  return (
    <main className="sub-bento-page">
      <SubpageHero
        eyebrow={`👩‍🏫 ผู้จัดทำข้อตกลง ว.PA • ${PA_ROUND_META.title}`}
        title="ข้อมูลผู้จัดทำข้อตกลง"
        description={`${PA_PROFILE.fullName} (${PA_PROFILE.nickname}) • ตำแหน่ง ${PA_PROFILE.position} กลุ่มสาระการเรียนรู้${PA_PROFILE.learningArea} ${PA_PROFILE.school}`}
        bgImage="/assets/images/thai-pa/scene-literature.jpg"
        action={{ label: 'ดูมาตรฐาน ว.PA 3 ด้าน ›', to: '/aspects' }}
      />

      {/* Profile Header Card */}
      <section className="bento-card sub-about-profile anim-rise anim-d2" aria-labelledby="teacher-name">
        <div className="about-avatar-card">
          <img
            src="/assets/images/logo-โรงเรียน.png"
            alt="ตราโรงเรียนคิชฌกูฏวิทยา"
            className="about-school-emblem"
          />
          <span className="about-school-label">{PA_PROFILE.school}</span>
        </div>

        <div className="about-profile-copy">
          <span className="sub-about-eyebrow">
            ตำแหน่ง {PA_PROFILE.position} • วิทยฐานะ {PA_PROFILE.academicStanding} • กลุ่มสาระฯ{' '}
            {PA_PROFILE.learningArea}
          </span>
          <h2 id="teacher-name">
            {PA_PROFILE.fullName} ({PA_PROFILE.nickname})
          </h2>
          <p>{PA_PROFILE.bio}</p>

          <div className="pa-profile-info-grid">
            <div className="pa-info-tile">
              <span>วุฒิการศึกษา</span>
              <strong>{PA_PROFILE.education}</strong>
            </div>
            <div className="pa-info-tile">
              <span>สถานศึกษา</span>
              <strong>
                {PA_PROFILE.school} ({PA_PROFILE.district})
              </strong>
            </div>
            <div className="pa-info-tile">
              <span>สังกัด</span>
              <strong>{PA_PROFILE.affiliation}</strong>
            </div>
            <div className="pa-info-tile">
              <span>รอบการประเมิน</span>
              <strong>
                {PA_ROUND_META.title} ({PA_ROUND_META.dateRange})
              </strong>
            </div>
          </div>
        </div>
      </section>

      {/* Leave Stats + G.K.S. Workload Summary */}
      <section className="pa-workload-split">
        {/* Leave Stats Card */}
        <article className="bento-card pa-detail-panel anim-rise anim-card-1">
          <div className="pa-panel-header">
            <span className="pa-pill-purple">รอบ {PA_ROUND_META.dateRange}</span>
            <h3>ข้อมูลการมาปฏิบัติราชการ</h3>
          </div>
          <div className="pa-leave-list">
            {PA_PROFILE.leaveStats.map((stat) => (
              <div key={stat.label} className="pa-leave-row">
                <span>{stat.label}</span>
                <strong>
                  {stat.times} ครั้ง • {stat.days} วัน
                </strong>
              </div>
            ))}
          </div>

          <div className="pa-panel-divider" />

          <dl className="about-contact-dl">
            <div>
              <dt>อีเมลติดต่อ</dt>
              <dd>{PA_PROFILE.email}</dd>
            </div>
            <div>
              <dt>ระบบจัดการเว็บ</dt>
              <dd>
                <Link to="/admin/editor" className="about-studio-link">
                  เปิด PA Studio Editor ›
                </Link>
              </dd>
            </div>
          </dl>
        </article>

        {/* G.K.S. Workload Summary */}
        <article className="bento-card pa-detail-panel anim-rise anim-card-2">
          <div className="pa-workload-head">
            <div className="pa-panel-header" style={{ marginBottom: 0 }}>
              <span className="pa-pill-gold">{PA_PROFILE.workloadTermLabel}</span>
              <h3>ภาระงานตามที่ ก.ค.ศ. กำหนด</h3>
            </div>
            <span className="pa-total-hours-badge">{PA_PROFILE.totalHoursText}</span>
          </div>

          {/* 7 Teaching Subjects Pills */}
          <div className="pa-subject-pills" aria-label="รายวิชาและกิจกรรมที่รับผิดชอบสอน">
            {PA_PROFILE.teachingSubjects.map((sub) => (
              <span key={`${sub.code}-${sub.name}`} className="pa-subject-chip">
                <strong>{sub.code}</strong> {sub.name} ({sub.level}) • {sub.hoursPerWeek}
              </span>
            ))}
          </div>

          {/* 4 Workload Categories */}
          <div className="pa-workload-grid">
            {PA_PROFILE.workloadSummary.map((item) => (
              <div key={item.label} className="pa-workload-box">
                <div className="pa-workload-box-top">
                  <strong>{item.label}</strong>
                  <span className="pa-pill-purple">{item.hoursPerWeek}</span>
                </div>
                {item.note && <p>{item.note}</p>}
              </div>
            ))}
          </div>
        </article>
      </section>

      {!hideExtraBlocks && <PageExtraBlocks pageId="pa_builtin_about" />}
    </main>
  )
}

export default AboutPage
