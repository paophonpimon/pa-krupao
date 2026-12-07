import { useState } from 'react'
import {
  DEFAULT_PA_HERO_SLIDES,
  THAI_FONT_OPTIONS,
  type HeroTextAlign,
  type HeroTitleColorMode,
  type PaHeroSlideConfig,
} from '../../services/heroStyleService'

type CustomizerTab = 'title' | 'caption' | 'layout'

interface HeroTextCustomizerDrawerProps {
  isOpen: boolean
  slides: PaHeroSlideConfig[]
  activeSlideIndex: number
  onSelectSlideIndex: (index: number) => void
  onChangeSlides: (nextSlides: PaHeroSlideConfig[]) => void
  onSave: (slidesToSave: PaHeroSlideConfig[]) => Promise<void>
  onReset: () => Promise<void>
  onClose: () => void
}

const COLOR_PRESETS: Array<{ label: string; color: string; end: string; glow: string; mode: HeroTitleColorMode }> = [
  { label: 'ทองออร่า', color: '#ffffff', end: '#e5a632', glow: '#ffd666', mode: 'gold-gradient' },
  { label: 'ขาวไข่มุก', color: '#ffffff', end: '#f3e8ff', glow: '#ffffff', mode: 'solid' },
  { label: 'ม่วง-ทอง', color: '#f5e1ff', end: '#f2b84b', glow: '#c084fc', mode: 'custom-gradient' },
  { label: 'ชมพู-ทอง', color: '#fff0f6', end: '#f59e0b', glow: '#f472b6', mode: 'custom-gradient' },
  { label: 'ม่วงเข้ม', color: '#2e1065', end: '#6d28d9', glow: '#ffffff', mode: 'custom-gradient' },
  { label: 'ทองเข้ม', color: '#fef08a', end: '#b45309', glow: '#facc15', mode: 'custom-gradient' },
]

export function HeroTextCustomizerDrawer({
  isOpen,
  slides,
  activeSlideIndex,
  onSelectSlideIndex,
  onChangeSlides,
  onSave,
  onReset,
  onClose,
}: HeroTextCustomizerDrawerProps) {
  const [tab, setTab] = useState<CustomizerTab>('title')
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState<string | null>(null)

  if (!isOpen) return null

  const current = slides[activeSlideIndex] || DEFAULT_PA_HERO_SLIDES[0]

  const updateCurrent = (patch: Partial<PaHeroSlideConfig>) => {
    const next = slides.map((s, idx) => (idx === activeSlideIndex ? { ...s, ...patch } : s))
    onChangeSlides(next)
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setStatusMsg(null)
      await onSave(slides)
      setStatusMsg('✅ บันทึกการตกแต่งขึ้นหน้าเว็บจริงเรียบร้อยแล้ว!')
    } catch (err: unknown) {
      const msg = (err as { message?: string })?.message || 'ไม่สามารถบันทึกได้ กรุณาตรวจสอบสิทธิ์ผู้ดูแล'
      setStatusMsg(`⚠️ ${msg}`)
    } finally {
      setSaving(false)
    }
  }

  const handleReset = async () => {
    if (!window.confirm('ต้องการรีเซ็ตข้อความ สี ฟอนต์ และขนาดของทุกสไลด์กลับเป็นค่าเริ่มต้นใช่หรือไม่?')) {
      return
    }
    try {
      setSaving(true)
      setStatusMsg(null)
      await onReset()
      setStatusMsg('↺ คืนค่าเริ่มต้นเรียบร้อยแล้ว')
    } catch (err: unknown) {
      const msg = (err as { message?: string })?.message || 'เกิดข้อผิดพลาด'
      setStatusMsg(`⚠️ ${msg}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <aside
      className="pa-hero-customizer-drawer"
      role="dialog"
      aria-label="เครื่องมือตกแต่งข้อความ สี ฟอนต์ และขนาดหน้าแรก"
    >
      <div className="pa-cust-head">
        <div>
          <span className="pa-cust-kicker">🎨 PA Hero Studio • ปรับแต่งแบบเห็นผลทันที</span>
          <h3>แต่งข้อความ / สี / ฟอนต์ / ขนาด</h3>
        </div>
        <button type="button" className="pa-cust-close" onClick={onClose} aria-label="ปิดแผงแต่งข้อความ">
          ✕
        </button>
      </div>

      {/* Slide Selector */}
      <div className="pa-cust-slides" role="tablist" aria-label="เลือกสไลด์ที่จะปรับแต่ง">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className={activeSlideIndex === idx ? 'active' : ''}
            onClick={() => onSelectSlideIndex(idx)}
          >
            สไลด์ {idx + 1}: {s.titleText.slice(0, 12) || `สไลด์ ${idx + 1}`}
          </button>
        ))}
      </div>

      {/* Sub-Tabs */}
      <div className="pa-cust-tabs" role="tablist">
        <button
          type="button"
          className={tab === 'title' ? 'active' : ''}
          onClick={() => setTab('title')}
        >
          ✨ หัวข้อใหญ่
        </button>
        <button
          type="button"
          className={tab === 'caption' ? 'active' : ''}
          onClick={() => setTab('caption')}
        >
          📝 ข้อความรอง
        </button>
        <button
          type="button"
          className={tab === 'layout' ? 'active' : ''}
          onClick={() => setTab('layout')}
        >
          🎛️ ระยะ &amp; เงา
        </button>
      </div>

      <div className="pa-cust-body">
        {tab === 'title' && (
          <>
            <label className="pa-cust-field">
              <span>ข้อความหัวข้อใหญ่ (เช่น E-Portfolio)</span>
              <input
                type="text"
                value={current.titleText}
                onChange={(e) => updateCurrent({ titleText: e.target.value })}
                placeholder="E-Portfolio"
              />
            </label>

            <label className="pa-cust-field">
              <span>เลือกฟอนต์หัวข้อใหญ่</span>
              <select
                value={current.titleFont}
                onChange={(e) => updateCurrent({ titleFont: e.target.value })}
              >
                {THAI_FONT_OPTIONS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ขนาดตัวอักษรหัวข้อใหญ่</span>
                <strong>{current.titleSizePx} px</strong>
              </div>
              <input
                type="range"
                min={48}
                max={180}
                step={2}
                value={current.titleSizePx}
                onChange={(e) => updateCurrent({ titleSizePx: Number(e.target.value) })}
              />
            </label>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ความหนาตัวอักษร (Font Weight)</span>
                <strong>{current.titleWeight}</strong>
              </div>
              <input
                type="range"
                min={400}
                max={900}
                step={100}
                value={current.titleWeight}
                onChange={(e) => updateCurrent({ titleWeight: Number(e.target.value) })}
              />
            </label>

            <div className="pa-cust-field">
              <span>ชุดสีสำเร็จรูป (คลิกเลือกได้ทันที)</span>
              <div className="pa-cust-presets">
                {COLOR_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    className="pa-cust-preset-btn"
                    onClick={() =>
                      updateCurrent({
                        titleColorMode: p.mode,
                        titleColor: p.color,
                        titleColorEnd: p.end,
                        titleGlowColor: p.glow,
                      })
                    }
                  >
                    <span
                      className="pa-cust-swatch"
                      style={{
                        background:
                          p.mode === 'solid'
                            ? p.color
                            : `linear-gradient(135deg, ${p.color}, ${p.end})`,
                      }}
                    />
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pa-cust-field">
              <span>รูปแบบสีตัวอักษร</span>
              <div className="pa-cust-seg">
                {(
                  [
                    { id: 'gold-gradient', label: 'ทองออร่า' },
                    { id: 'solid', label: 'สีเดี่ยว' },
                    { id: 'custom-gradient', label: 'ไล่เฉด 2 สี' },
                  ] as Array<{ id: HeroTitleColorMode; label: string }>
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={current.titleColorMode === m.id ? 'active' : ''}
                    onClick={() => updateCurrent({ titleColorMode: m.id })}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pa-cust-color-row">
              <label className="pa-cust-color-box">
                <span>{current.titleColorMode === 'solid' ? 'สีตัวอักษร' : 'สีบน (เริ่ม)'}</span>
                <input
                  type="color"
                  value={current.titleColor}
                  onChange={(e) => updateCurrent({ titleColor: e.target.value })}
                />
              </label>

              {current.titleColorMode !== 'solid' && (
                <label className="pa-cust-color-box">
                  <span>สีล่าง (ปลาย)</span>
                  <input
                    type="color"
                    value={current.titleColorEnd}
                    onChange={(e) => updateCurrent({ titleColorEnd: e.target.value })}
                  />
                </label>
              )}

              <label className="pa-cust-color-box">
                <span>สีแสงออร่า</span>
                <input
                  type="color"
                  value={current.titleGlowColor}
                  onChange={(e) => updateCurrent({ titleGlowColor: e.target.value })}
                />
              </label>
            </div>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ความฟุ้งของแสงออร่า</span>
                <strong>{current.titleGlowStrength} px</strong>
              </div>
              <input
                type="range"
                min={0}
                max={64}
                step={2}
                value={current.titleGlowStrength}
                onChange={(e) => updateCurrent({ titleGlowStrength: Number(e.target.value) })}
              />
            </label>
          </>
        )}

        {tab === 'caption' && (
          <>
            <label className="pa-cust-field">
              <span>บรรทัดหัวข้อรอง (เช่น การพัฒนางานตามข้อตกลง)</span>
              <input
                type="text"
                value={current.captionTitle}
                onChange={(e) => updateCurrent({ captionTitle: e.target.value })}
              />
            </label>

            <div className="pa-cust-inline-2">
              <label className="pa-cust-field">
                <span>ฟอนต์หัวข้อรอง</span>
                <select
                  value={current.captionTitleFont}
                  onChange={(e) => updateCurrent({ captionTitleFont: e.target.value })}
                >
                  {THAI_FONT_OPTIONS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label.split(' ')[0]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="pa-cust-color-box">
                <span>สีหัวข้อรอง</span>
                <input
                  type="color"
                  value={current.captionTitleColor}
                  onChange={(e) => updateCurrent({ captionTitleColor: e.target.value })}
                />
              </label>
            </div>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ขนาดหัวข้อรอง</span>
                <strong>{current.captionTitleSizePx} px</strong>
              </div>
              <input
                type="range"
                min={18}
                max={56}
                step={1}
                value={current.captionTitleSizePx}
                onChange={(e) => updateCurrent({ captionTitleSizePx: Number(e.target.value) })}
              />
            </label>

            <label className="pa-cust-field">
              <span>บรรทัดรายละเอียด (ขึ้นบรรทัดใหม่ได้ตามต้องการ 1 บรรทัด = 1 แถว)</span>
              <textarea
                rows={4}
                value={current.captionSubLines.join('\n')}
                onChange={(e) =>
                  updateCurrent({
                    captionSubLines: e.target.value.split('\n'),
                  })
                }
              />
            </label>

            <div className="pa-cust-inline-2">
              <label className="pa-cust-field">
                <span>ฟอนต์รายละเอียด</span>
                <select
                  value={current.captionSubFont}
                  onChange={(e) => updateCurrent({ captionSubFont: e.target.value })}
                >
                  {THAI_FONT_OPTIONS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label.split(' ')[0]}
                    </option>
                  ))}
                </select>
              </label>

              <label className="pa-cust-color-box">
                <span>สีรายละเอียด</span>
                <input
                  type="color"
                  value={current.captionSubColor}
                  onChange={(e) => updateCurrent({ captionSubColor: e.target.value })}
                />
              </label>
            </div>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ขนาดรายละเอียด</span>
                <strong>{current.captionSubSizePx} px</strong>
              </div>
              <input
                type="range"
                min={12}
                max={34}
                step={1}
                value={current.captionSubSizePx}
                onChange={(e) => updateCurrent({ captionSubSizePx: Number(e.target.value) })}
              />
            </label>

            <label className="pa-cust-field">
              <span>บรรทัดท้าย (ชื่อครู / โรงเรียน)</span>
              <input
                type="text"
                value={current.captionDesc}
                onChange={(e) => updateCurrent({ captionDesc: e.target.value })}
              />
            </label>

            <div className="pa-cust-inline-2">
              <label className="pa-cust-slider" style={{ margin: 0 }}>
                <div className="pa-cust-slider-top">
                  <span>ขนาดบรรทัดท้าย</span>
                  <strong>{current.captionDescSizePx} px</strong>
                </div>
                <input
                  type="range"
                  min={12}
                  max={28}
                  step={1}
                  value={current.captionDescSizePx}
                  onChange={(e) => updateCurrent({ captionDescSizePx: Number(e.target.value) })}
                />
              </label>

              <label className="pa-cust-color-box">
                <span>สีบรรทัดท้าย</span>
                <input
                  type="color"
                  value={current.captionDescColor}
                  onChange={(e) => updateCurrent({ captionDescColor: e.target.value })}
                />
              </label>
            </div>
          </>
        )}

        {tab === 'layout' && (
          <>
            <div className="pa-cust-field">
              <span>การจัดวางข้อความ</span>
              <div className="pa-cust-seg">
                {(
                  [
                    { id: 'left', label: '⬅ ชิดซ้าย' },
                    { id: 'center', label: '⬌ กึ่งกลาง' },
                    { id: 'right', label: '➡ ชิดขวา' },
                  ] as Array<{ id: HeroTextAlign; label: string }>
                ).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={current.textAlign === a.id ? 'active' : ''}
                    onClick={() => updateCurrent({ textAlign: a.id })}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ขยับตำแหน่งหัวข้อใหญ่ ขึ้น / ลง</span>
                <strong>{current.titleTopOffset > 0 ? `+${current.titleTopOffset}` : current.titleTopOffset} px</strong>
              </div>
              <input
                type="range"
                min={-30}
                max={120}
                step={2}
                value={current.titleTopOffset}
                onChange={(e) => updateCurrent({ titleTopOffset: Number(e.target.value) })}
              />
            </label>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ระยะห่างระหว่างหัวข้อใหญ่กับข้อความด้านล่าง</span>
                <strong>{current.captionGapPx} px</strong>
              </div>
              <input
                type="range"
                min={0}
                max={120}
                step={2}
                value={current.captionGapPx}
                onChange={(e) => updateCurrent({ captionGapPx: Number(e.target.value) })}
              />
            </label>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ระยะห่างระหว่างแต่ละบรรทัด</span>
                <strong>{current.captionLineGapPx} px</strong>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                step={1}
                value={current.captionLineGapPx}
                onChange={(e) => updateCurrent({ captionLineGapPx: Number(e.target.value) })}
              />
            </label>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ความเข้มเงาตัวอักษร (ช่วยให้อ่านชัด)</span>
                <strong>{current.captionShadowStrength}%</strong>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={current.captionShadowStrength}
                onChange={(e) => updateCurrent({ captionShadowStrength: Number(e.target.value) })}
              />
            </label>

            <label className="pa-cust-slider">
              <div className="pa-cust-slider-top">
                <span>ความทึบฉากหลังข้อความ (0% = ไม่มีกรอบ)</span>
                <strong>{current.captionBgOpacity}%</strong>
              </div>
              <input
                type="range"
                min={0}
                max={75}
                step={5}
                value={current.captionBgOpacity}
                onChange={(e) => updateCurrent({ captionBgOpacity: Number(e.target.value) })}
              />
            </label>
          </>
        )}
      </div>

      {statusMsg && <div className="pa-cust-status">{statusMsg}</div>}

      <div className="pa-cust-foot">
        <button
          type="button"
          className="pa-cust-reset-btn"
          onClick={handleReset}
          disabled={saving}
        >
          ↺ คืนค่าเริ่มต้น
        </button>
        <button
          type="button"
          className="pa-cust-save-btn"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? '⏳ กำลังบันทึก...' : '💾 บันทึกขึ้นเว็บจริง'}
        </button>
      </div>
    </aside>
  )
}
