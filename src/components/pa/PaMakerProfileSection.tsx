import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { PA_PROFILE } from '../../data/paData'
import {
  saveResourceLink,
  subscribeToResourceLinks,
  type ResourceLinkMap,
} from '../../services/resourceLinkService'
import { convertGoogleDriveImageUrl } from '../../utils/embedHelpers'
import { ScrollReveal } from '../cinematic/ScrollReveal'
import { ResourceLinkEditorModal } from '../editor/ResourceLinkModal'

const WORKLOAD_SUBJECT_ROWS = [
  { code: 'ท21102', name: 'รายวิชาภาษาไทย 1', hours: '7.5 ชม./สัปดาห์' },
  { code: 'ท32102', name: 'รายวิชาภาษาไทย 3', hours: '5 ชม./สัปดาห์' },
  { code: 'ท20209', name: 'รายวิชาเรียงถ้อยร้อยคำท้องถิ่น', hours: '1.67 ชม./สัปดาห์' },
  { code: 'ส20232', name: 'รายวิชามัคคุเทศก์น้อย', hours: '0.83 ชม./สัปดาห์' },
  { code: 'ก21901', name: 'กิจกรรมพัฒนาผู้เรียนแนะแนว/หน้าที่พลเมือง', hours: '1.67 ชม./สัปดาห์' },
  { code: 'ลส', name: 'กิจกรรมลูกเสือเนตรนารี', hours: '0.83 ชม./สัปดาห์' },
  { code: 'ชน', name: 'กิจกรรมชุมนุมห้องสมุด', hours: '0.83 ชม./สัปดาห์' },
]

const PROFILE_ROWS = [
  { label: 'ชื่อ-สกุล', value: PA_PROFILE.fullName },
  {
    label: 'ตำแหน่ง / วิทยฐานะ',
    value: `${PA_PROFILE.position}   (วิทยฐานะ ${PA_PROFILE.academicStanding})`,
  },
  { label: 'วุฒิการศึกษา', value: PA_PROFILE.education },
  { label: 'กลุ่มสาระการเรียนรู้', value: PA_PROFILE.learningArea },
  { label: 'สถานศึกษา', value: PA_PROFILE.school },
  { label: 'สังกัด', value: PA_PROFILE.affiliation },
]

export function PaMakerProfileSection() {
  const { isAdmin, user } = useAuth()
  const [coreLinks, setCoreLinks] = useState<ResourceLinkMap>({})
  const [editingPhoto, setEditingPhoto] = useState(false)

  useEffect(() => {
    return subscribeToResourceLinks('pa_links_core', setCoreLinks)
  }, [])

  const rawPhotoUrl = coreLinks['teacher-portrait'] || ''
  const photoSrc = rawPhotoUrl ? convertGoogleDriveImageUrl(rawPhotoUrl) : ''

  return (
    <section
      id="pa-maker-profile"
      className="pa-maker-section"
      aria-labelledby="pa-maker-heading"
    >
      <ScrollReveal y={28} duration={0.75}>
        <div className="pa-maker-card bento-card">
          {/* Header */}
          <div className="pa-maker-header">
            <span className="pa-pill-gold">ข้อมูลผู้จัดทำข้อตกลง (ว.PA)</span>
            <h2 id="pa-maker-heading">ผู้จัดทำข้อตกลง</h2>
          </div>

          {/* Top Grid: Teacher Portrait (Left) + Clean Typographic Profile & Leave Stats (Right) */}
          <div className="pa-maker-top-grid">
            <div className="pa-maker-portrait-col">
              <div className="pa-maker-portrait-frame">
                {photoSrc ? (
                  <img
                    src={photoSrc}
                    alt={`${PA_PROFILE.fullName} (${PA_PROFILE.nickname})`}
                    className="pa-maker-portrait-img"
                  />
                ) : (
                  <div className="pa-maker-portrait-placeholder">
                    <img
                      src="/assets/images/logo-โรงเรียน.png"
                      alt="ตราโรงเรียนคิชฌกูฏวิทยา"
                      className="pa-maker-placeholder-logo"
                    />
                    <strong>{PA_PROFILE.fullName}</strong>
                    <span>({PA_PROFILE.nickname})</span>
                  </div>
                )}
              </div>

              {isAdmin && (
                <button
                  type="button"
                  className="kdc-inline-edit-link-btn"
                  style={{ marginTop: 10 }}
                  onClick={() => setEditingPhoto(true)}
                >
                  ✏️ เปลี่ยนรูปผู้จัดทำ (Google Drive / URL)
                </button>
              )}
            </div>

            <div className="pa-maker-info-col">
              <div className="pa-maker-info-grid">
                {PROFILE_ROWS.map((row) => (
                  <div key={row.label} className="pa-maker-info-item">
                    <small>{row.label}</small>
                    <strong>{row.value}</strong>
                  </div>
                ))}
              </div>

              <div className="pa-maker-leave-box">
                <div className="pa-maker-leave-head">
                  <span>จำนวนวันลาในรอบการประเมิน</span>
                  <span className="pa-leave-total-pill">รวม - วัน</span>
                </div>
                <div className="pa-maker-leave-cards">
                  <div className="pa-leave-mini-card">
                    <span>1) ลาป่วย</span>
                    <strong>- ครั้ง • - วัน</strong>
                  </div>
                  <div className="pa-leave-mini-card">
                    <span>2) ลากิจ</span>
                    <strong>- ครั้ง • - วัน</strong>
                  </div>
                  <div className="pa-leave-mini-card">
                    <span>3) ลาอื่นๆ (โปรดระบุ)</span>
                    <strong>- ครั้ง • - วัน</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Block: Clean Apple-Editorial 2-Tone (Violet + Gold) G.K.S. Workload Panel */}
          <div className="pa-maker-workload-panel">
            <img
              src="/assets/images/logo-โรงเรียน.png"
              alt=""
              aria-hidden="true"
              className="pa-maker-watermark"
            />

            <div className="pa-maker-workload-inner">
              {/* Clean Editorial Header */}
              <div className="pa-wl-clean-head">
                <div>
                  <span className="pa-pill-gold">ภาคเรียนที่ 1 ปีการศึกษา 2568</span>
                  <h3>ภาระงานตามที่ ก.ค.ศ. กำหนด</h3>
                  <p>1. ภาระงาน จะมีภาระงานเป็นไปตามที่ ก.ค.ศ. กำหนด • กลุ่มสาระการเรียนรู้ภาษาไทย</p>
                </div>
                <div className="pa-wl-summary-pills">
                  <div className="pa-wl-stat-chip">
                    <small>สอน + กิจกรรม</small>
                    <strong>20 ชม./สัปดาห์</strong>
                  </div>
                  <div className="pa-wl-stat-chip accent-gold">
                    <small>ปฏิบัติงานพิเศษ</small>
                    <strong>5 ชม./สัปดาห์</strong>
                  </div>
                </div>
              </div>

              {/* Section 1.1: Clean Editorial Subject List (No progress bars, no rainbow clutter) */}
              <div className="pa-wl-section-card">
                <div className="pa-wl-section-head">
                  <span className="pa-wl-badge-num">1.1</span>
                  <div>
                    <h4>ชั่วโมงสอนตามตารางสอน จำนวน 18 ชั่วโมง/สัปดาห์ ดังนี้</h4>
                    <small>กลุ่มสาระการเรียนรู้ภาษาไทย และกิจกรรมพัฒนาผู้เรียน</small>
                  </div>
                </div>

                <div className="pa-wl-editorial-list">
                  {WORKLOAD_SUBJECT_ROWS.map((sub) => (
                    <div key={sub.name} className="pa-wl-editorial-row">
                      <div className="pa-wl-editorial-left">
                        <span className="pa-wl-code-tag">{sub.code}</span>
                        <span className="pa-wl-subj-name">{sub.name}</span>
                      </div>
                      <strong className="pa-wl-hours-val">{sub.hours}</strong>
                    </div>
                  ))}
                </div>

                <div className="pa-wl-subtotal-line">
                  <span>รวมชั่วโมงสอนตามตารางสอน</span>
                  <strong>จำนวน 20 ชั่วโมง/สัปดาห์</strong>
                </div>
              </div>

              {/* Sections 1.2 - 1.4: Clean Uniform Glass Cards with Subtle Gold Emphasis on 1.3 */}
              <div className="pa-wl-duties-grid">
                <div className="pa-wl-duty-card">
                  <div className="pa-wl-duty-top">
                    <span className="pa-wl-badge-num soft">1.2</span>
                    <span className="pa-wl-duty-hrs">- ชม./สัปดาห์</span>
                  </div>
                  <h4>งานส่งเสริมและสนับสนุนการจัดการเรียนรู้</h4>
                  <p>เตรียมการสอน วัดผลประเมินผล และดูแลช่วยเหลือผู้เรียน</p>
                </div>

                <div className="pa-wl-duty-card is-highlight">
                  <div className="pa-wl-duty-top">
                    <span className="pa-wl-badge-num gold">1.3</span>
                    <span className="pa-wl-duty-hrs gold">10 ชม./สัปดาห์</span>
                  </div>
                  <h4>งานพัฒนาคุณภาพการจัดการศึกษาของสถานศึกษา</h4>
                  <div className="pa-wl-duty-sublines">
                    <div>
                      <span>งานครูประจำชั้นฯ</span>
                      <strong>2.5 ชม./สัปดาห์</strong>
                    </div>
                    <div>
                      <span>เวรประจำวัน/กิจกรรมหน้าเสาธง</span>
                      <strong>2.5 ชม./สัปดาห์</strong>
                    </div>
                  </div>
                </div>

                <div className="pa-wl-duty-card">
                  <div className="pa-wl-duty-top">
                    <span className="pa-wl-badge-num soft">1.4</span>
                    <span className="pa-wl-duty-hrs">- ชม./สัปดาห์</span>
                  </div>
                  <h4>งานตอบสนองนโยบายและจุดเน้น</h4>
                  <p>ดำเนินงานตามนโยบายและจุดเน้นของสถานศึกษาและต้นสังกัด</p>
                </div>
              </div>

              <div className="pa-wl-subtotal-line gold">
                <span>รวมชั่วโมงปฏิบัติงานพิเศษ</span>
                <strong>จำนวน 5 ชั่วโมง/สัปดาห์</strong>
              </div>

              {/* Refined Official Grand Total Bar */}
              <div className="pa-wl-grand-total-clean">
                <span>รวมชั่วโมงภาระงานทั้งสิ้น</span>
                <strong>จำนวน 20 ชั่วโมง 20 นาที/สัปดาห์</strong>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ResourceLinkEditorModal
        isOpen={editingPhoto}
        itemTitle="รูปภาพผู้จัดทำข้อตกลง (ครูเภา)"
        itemCategory="วางลิงก์รูปภาพ Google Drive หรือ URL รูปภาพโดยตรง"
        initialUrl={rawPhotoUrl}
        onClose={() => setEditingPhoto(false)}
        onSave={async (nextUrl) => {
          const updated = await saveResourceLink(
            'pa_links_core',
            coreLinks,
            'teacher-portrait',
            nextUrl,
            user?.email || 'paopornpimon@gmail.com',
          )
          setCoreLinks(updated)
        }}
      />
    </section>
  )
}
