import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Users, GraduationCap, User, Phone, Laptop, Wrench, Calendar,
  Lock, DollarSign, FileText, ArrowRight, Check, AlertCircle,
  MapPin, Clock, ChevronDown, BookOpen, Award, Search,
  Mail, Home, Download, MessageCircle, CreditCard, Video, Printer,
  Monitor, CheckCircle, X, Sun, Moon, Users2, Building2, HelpCircle,
} from 'lucide-react'

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB5E00]'

const today = () => new Date().toISOString().split('T')[0]

/* =========================================================
   Constants
   ========================================================= */

const devices = [
  'Laptop',
  'All-in-one / Screen',
  'Printer',
  'Mobile phone',
  'Other electronics',
]

const technicians = [
  'Any available',
  'Ahmed Mohamed',
  'Fatima Ali',
  'Yusuf Abdullahi',
  'Hassan Ibrahim',
]

const courses = [
  {
    id: 'computer_repairing',
    label: 'Computer Repairing',
    duration: '3 Months',
    icon: Laptop,
    color: 'blue',
  },
  {
    id: 'printer_repairing',
    label: 'Printer Repairing',
    duration: '3 Months',
    icon: Printer,
    color: 'orange',
  },
  {
    id: 'cctv_installation',
    label: 'CCTV Installation',
    duration: '2 Months',
    icon: Video,
    color: 'emerald',
  },
]

const weekdays = [
  { id: 'saturday', label: 'Saturday', short: 'Sat' },
  { id: 'sunday', label: 'Sunday', short: 'Sun' },
  { id: 'monday', label: 'Monday', short: 'Mon' },
  { id: 'tuesday', label: 'Tuesday', short: 'Tue' },
  { id: 'wednesday', label: 'Wednesday', short: 'Wed' },
  { id: 'thursday', label: 'Thursday', short: 'Thu' },
]

const shifts = [
  { id: 'shift1', time: '08:00 – 10:00 AM', short: '8–10 AM', label: 'Morning', icon: Sun, seats: 20 },
  { id: 'shift2', time: '01:00 – 03:00 PM', short: '1–3 PM', label: 'Afternoon', icon: Sun, seats: 20 },
  { id: 'shift3', time: '04:00 – 05:30 PM', short: '4–5:30 PM', label: 'Evening', icon: Moon, seats: 20 },
]

const hearOptions = [
  'Social Media',
  'Friend / Family Referral',
  'Google Search',
  'Walk-in',
  'WhatsApp Group',
  'Other',
]

const inputBase =
  'w-full rounded-xl border border-[#E5E7EB] bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#101827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0B03AF] focus:ring-2 focus:ring-[#0B03AF]/10'

const labelBase = 'block text-xs font-bold uppercase tracking-wider text-[#4A5568]'

/* =========================================================
   Page
   ========================================================= */

export default function RegisterPage() {
  const [tab, setTab] = useState('customer')
  const [success, setSuccess] = useState(null)

  return (
    <div className="min-h-screen bg-[#FAFAFB] antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap');
        body{font-family:'Space Grotesk',system-ui,sans-serif}
        .font-mono{font-family:'JetBrains Mono',monospace}
        html{scroll-behavior:smooth}
        @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6">
          <Link to="/" className={`flex items-center gap-2.5 rounded-lg ${focus}`}>
            <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-[#0B03AF] text-white">
              <span className="text-xs font-black">KX</span>
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#EB5E00]" />
            </div>
            <div className="leading-none">
              <p className="text-sm font-black tracking-tight text-[#101827]">KIFAAX</p>
              <p className="mt-0.5 text-[8px] font-bold tracking-[0.18em] text-[#EB5E00]">
                COMPUTER & ELECTRONICS
              </p>
            </div>
          </Link>

          <Link
            to="/dashboard"
            className={`inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-bold text-[#101827] transition hover:border-[#0B03AF] hover:text-[#0B03AF] ${focus}`}
          >
            Dashboard <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* MAIN */}
      <main className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 sm:py-14">

        {/* Page head */}
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-[#EB5E00]">
            / Registration
          </p>
          <h1 className="mt-3 text-3xl font-black leading-[1.05] tracking-tight text-[#101827] sm:text-4xl">
            Register a customer or a student.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#6B7280]">
            Two registrations, one page. Book a device repair for a customer, or enroll
            a student in one of our repair courses.
          </p>
        </div>

        {/* Success banner */}
        {success && !success.card && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
            <div className="flex-1">
              <p className="text-sm font-black text-emerald-900">{success.title}</p>
              <p className="mt-0.5 text-sm text-emerald-700">{success.message}</p>
            </div>
            <button
              onClick={() => setSuccess(null)}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-900"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Tab switcher */}
        <div className="mb-8 inline-flex w-full rounded-2xl border border-[#E5E7EB] bg-white p-1.5 sm:w-auto" role="tablist">
          <button
            role="tab"
            aria-selected={tab === 'customer'}
            onClick={() => setTab('customer')}
            className={`flex flex-1 items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-bold transition sm:flex-initial ${
              tab === 'customer'
                ? 'bg-[#0B03AF] text-white shadow-[0_6px_18px_rgba(11,3,175,.2)]'
                : 'text-[#6B7280] hover:bg-[#F7F8FC] hover:text-[#101827]'
            } ${focus}`}
          >
            <Users className="h-4 w-4" />
            <span>Customer Repair</span>
          </button>
          <button
            role="tab"
            aria-selected={tab === 'student'}
            onClick={() => setTab('student')}
            className={`flex flex-1 items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-bold transition sm:flex-initial ${
              tab === 'student'
                ? 'bg-[#EB5E00] text-white shadow-[0_6px_18px_rgba(235,94,0,.22)]'
                : 'text-[#6B7280] hover:bg-[#F7F8FC] hover:text-[#101827]'
            } ${focus}`}
          >
            <GraduationCap className="h-4 w-4" />
            <span>Student Enrollment</span>
          </button>
        </div>

        {/* Tab content */}
        {tab === 'customer' ? (
          <CustomerRepairForm onSuccess={setSuccess} />
        ) : (
          <StudentEnrollmentForm onSuccess={setSuccess} success={success} />
        )}
      </main>
    </div>
  )
}

/* =========================================================
   Customer Repair Form (unchanged)
   ========================================================= */

function CustomerRepairForm({ onSuccess }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    device: devices[0],
    technician: technicians[0],
    receivedDate: today(),
    pickupDate: '',
    issue: '',
    devicePassword: '',
    fee: '',
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      // TODO: wire to your API — await repairsApi.create(form)
      await new Promise((r) => setTimeout(r, 600))
      onSuccess({
        title: 'Customer registered',
        message: `${form.fullName}'s ${form.device.toLowerCase()} repair is booked for ${form.receivedDate}.`,
      })
      setForm({
        fullName: '', phone: '', device: devices[0], technician: technicians[0],
        receivedDate: today(), pickupDate: '', issue: '', devicePassword: '', fee: '',
      })
    } catch (err) {
      setError(err?.userMessage || err?.message || 'Could not register customer.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1fr_360px]">

      {/* Form panel */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">

        <header className="mb-6 flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#F3F4FF] text-[#0B03AF]">
            <Users className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-black tracking-tight text-[#101827]">
              Customer repair registration
            </h2>
            <p className="text-sm text-[#6B7280]">
              Fill in the customer and device details.
            </p>
          </div>
        </header>

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <span className="text-sm font-medium text-red-700">{error}</span>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">

          {/* Full name */}
          <div>
            <label htmlFor="c-name" className={labelBase}>Full name</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <User className="h-4 w-4" />
              </span>
              <input
                id="c-name"
                type="text"
                autoComplete="name"
                className={inputBase}
                placeholder="Ahmed Mohamed"
                value={form.fullName}
                onChange={set('fullName')}
                required
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="c-phone" className={labelBase}>Phone number</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Phone className="h-4 w-4" />
              </span>
              <input
                id="c-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className={inputBase}
                placeholder="+252 61 7572028"
                value={form.phone}
                onChange={set('phone')}
                required
              />
            </div>
          </div>

          {/* Device */}
          <div>
            <label htmlFor="c-device" className={labelBase}>Device</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Laptop className="h-4 w-4" />
              </span>
              <select
                id="c-device"
                className={`${inputBase} appearance-none pr-10`}
                value={form.device}
                onChange={set('device')}
              >
                {devices.map((d) => <option key={d}>{d}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
            </div>
          </div>

          {/* Technician */}
          <div>
            <label htmlFor="c-tech" className={labelBase}>Technician</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Wrench className="h-4 w-4" />
              </span>
              <select
                id="c-tech"
                className={`${inputBase} appearance-none pr-10`}
                value={form.technician}
                onChange={set('technician')}
              >
                {technicians.map((t) => <option key={t}>{t}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
            </div>
          </div>

          {/* Received date */}
          <div>
            <label htmlFor="c-received" className={labelBase}>Received date</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                id="c-received"
                type="date"
                className={`${inputBase} pr-4`}
                value={form.receivedDate}
                onChange={set('receivedDate')}
                required
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-[#9CA3AF]">
              Defaults to today · editable
            </p>
          </div>

          {/* Pickup date */}
          <div>
            <label htmlFor="c-pickup" className={labelBase}>
              Pickup date <span className="font-normal normal-case tracking-normal text-[#9CA3AF]">(optional)</span>
            </label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                id="c-pickup"
                type="date"
                className={`${inputBase} pr-4`}
                value={form.pickupDate}
                onChange={set('pickupDate')}
                min={form.receivedDate}
              />
            </div>
          </div>

          {/* Fee */}
          <div>
            <label htmlFor="c-fee" className={labelBase}>Fee</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <DollarSign className="h-4 w-4" />
              </span>
              <input
                id="c-fee"
                type="number"
                inputMode="decimal"
                min={0}
                step="0.01"
                className={`${inputBase} pr-14`}
                placeholder="0.00"
                value={form.fee}
                onChange={set('fee')}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-[#9CA3AF]">
                USD
              </span>
            </div>
          </div>

          {/* Device password */}
          <div>
            <label htmlFor="c-pass" className={labelBase}>Device password</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Lock className="h-4 w-4" />
              </span>
              <input
                id="c-pass"
                type="text"
                className={inputBase}
                placeholder="PIN or password (if any)"
                value={form.devicePassword}
                onChange={set('devicePassword')}
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-[#9CA3AF]">
              Needed to test the device after repair
            </p>
          </div>

          {/* Issue */}
          <div className="sm:col-span-2">
            <label htmlFor="c-issue" className={labelBase}>Issue</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-4 text-[#9CA3AF]">
                <FileText className="h-4 w-4" />
              </span>
              <textarea
                id="c-issue"
                rows={4}
                className={`${inputBase} resize-none`}
                placeholder="Describe the fault reported by the customer…"
                value={form.issue}
                onChange={set('issue')}
                required
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-6">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
            Fields marked <span className="text-[#EB5E00]">*</span> are required
          </p>
          <div className="flex gap-2">
            <button
              type="reset"
              className={`rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-bold text-[#101827] transition hover:border-[#0B03AF] hover:text-[#0B03AF] ${focus}`}
            >
              Clear
            </button>
            <button
              type="submit"
              disabled={saving}
              className={`inline-flex items-center gap-2 rounded-xl bg-[#0B03AF] px-6 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(11,3,175,.2)] transition hover:-translate-y-0.5 hover:bg-[#09028A] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${focus}`}
            >
              {saving ? 'Registering…' : (
                <>Register customer <ArrowRight className="h-4 w-4" /></>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="space-y-4">
        <SummaryCard icon={<Laptop className="h-5 w-5" />} tone="blue" title="Device summary">
          <SummaryRow label="Customer" value={form.fullName || '—'} />
          <SummaryRow label="Device" value={form.device} />
          <SummaryRow label="Technician" value={form.technician} />
          <SummaryRow label="Received" value={form.receivedDate || '—'} />
          <SummaryRow label="Pickup" value={form.pickupDate || '—'} />
          <SummaryRow label="Fee" value={form.fee ? `$${form.fee}` : '—'} />
        </SummaryCard>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#EB5E00]">
            Reminders
          </p>
          <ul className="mt-3 space-y-2.5">
            {[
              'Ask the customer to back up before repair.',
              'Confirm the device password works before they leave.',
              'Give a pickup date if the repair will take more than a day.',
              'Log the fee so the finance view stays accurate.',
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A5568]">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#F3F4FF] text-[#0B03AF]">
                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FC] p-5">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EB5E00]" />
            <div>
              <p className="text-xs font-black text-[#101827]">Bakaraha, Mogadishu</p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">Sat–Thu · 7:30 AM – 5:30 PM</p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">Friday · Closed</p>
            </div>
          </div>
        </div>
      </aside>
    </form>
  )
}

/* =========================================================
   Student Enrollment Form (UPDATED — includes full features)
   ========================================================= */

function StudentEnrollmentForm({ onSuccess, success }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    course: '',
    dayShifts: {}, // { dayId: shiftId }
    enrolledDate: today(),
    feeTotal: '',
    feePaid: '',
    password: '',
    howDidYouHear: '',
    notes: '',
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [activeDayPicker, setActiveDayPicker] = useState(null)
  const [registeredStudent, setRegisteredStudent] = useState(null)
  const cardRef = useRef(null)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const activeCourse = courses.find((c) => c.id === form.course)

  /* ---- day/shift handlers ---- */

  const onDayClick = (dayId) => {
    // If already has a shift, remove it
    if (form.dayShifts[dayId]) {
      const next = { ...form.dayShifts }
      delete next[dayId]
      setForm((f) => ({ ...f, dayShifts: next }))
      setActiveDayPicker(null)
    } else {
      // Open shift picker inline for this day
      setActiveDayPicker(activeDayPicker === dayId ? null : dayId)
    }
  }

  const onShiftPick = (dayId, shiftId) => {
    setForm((f) => ({
      ...f,
      dayShifts: { ...f.dayShifts, [dayId]: shiftId },
    }))
    setActiveDayPicker(null)
  }

  const removeDayShift = (dayId) => {
    const next = { ...form.dayShifts }
    delete next[dayId]
    setForm((f) => ({ ...f, dayShifts: next }))
  }

  const getShift = (shiftId) => shifts.find((s) => s.id === shiftId)
  const getDay = (dayId) => weekdays.find((d) => d.id === dayId)

  /* ---- submit ---- */

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.course) {
      setError('Please select a course.')
      return
    }
    if (Object.keys(form.dayShifts).length === 0) {
      setError('Please select at least one training day with a shift.')
      return
    }

    setSaving(true)
    try {
      // TODO: wire to your API — await studentsApi.create(form)
      await new Promise((r) => setTimeout(r, 700))

      const regNo = `KX-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`

      const student = {
        ...form,
        registrationNumber: regNo,
        registrationDate: form.enrolledDate,
        courseLabel: activeCourse?.label || form.course,
      }

      setRegisteredStudent(student)
      onSuccess({
        card: true,
        title: 'Student enrolled',
        message: `${form.fullName} is enrolled in ${student.courseLabel}.`,
      })
    } catch (err) {
      setError(err?.userMessage || err?.message || 'Could not enroll student.')
    } finally {
      setSaving(false)
    }
  }

  /* ---- reset ---- */

  const resetForm = () => {
    setRegisteredStudent(null)
    setForm({
      fullName: '', phone: '', email: '', address: '', course: '',
      dayShifts: {}, enrolledDate: today(), feeTotal: '', feePaid: '',
      password: '', howDidYouHear: '', notes: '',
    })
    setActiveDayPicker(null)
    setError('')
    onSuccess(null)
  }

  /* ---- download card ---- */

  const downloadCard = async () => {
    if (!cardRef.current) return
    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: '#ffffff',
        useCORS: true,
      })
      const link = document.createElement('a')
      link.download = `KIFAAX-ID-${registeredStudent.registrationNumber}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (err) {
      console.error(err)
      alert('Could not download card. Make sure html2canvas is installed.')
    }
  }

  /* ---- share on WhatsApp ---- */

  const shareWhatsApp = () => {
    if (!registeredStudent) return
    const schedule = Object.entries(registeredStudent.dayShifts)
      .map(([dayId, shiftId]) => {
        const day = getDay(dayId)?.label || dayId
        const shift = getShift(shiftId)?.time || shiftId
        return `• ${day}: ${shift}`
      })
      .join('\n')

    const text =
      `🏫 *KIFAAX COMPUTERS & REPAIRING*\n` +
      `────────────────────\n\n` +
      `🎓 *STUDENT ID CARD*\n\n` +
      `*Name:* ${registeredStudent.fullName}\n` +
      `*ID:* ${registeredStudent.registrationNumber}\n` +
      `*Course:* ${registeredStudent.courseLabel}\n` +
      `*Phone:* ${registeredStudent.phone}\n` +
      `*Schedule:*\n${schedule}\n\n` +
      `🌐 www.kifaaxcomputers.com`

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  /* ---- SUCCESS: show ID card ---- */

  if (registeredStudent) {
    return <StudentIdCard
      student={registeredStudent}
      cardRef={cardRef}
      onDownload={downloadCard}
      onShare={shareWhatsApp}
      onReset={resetForm}
      getDay={getDay}
      getShift={getShift}
    />
  }

  /* ---- FORM ---- */

  return (
    <form onSubmit={onSubmit} className="grid gap-6 lg:grid-cols-[1fr_360px]">

      {/* Form panel */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">

        <header className="mb-6 flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#FFF4EC] text-[#EB5E00]">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-black tracking-tight text-[#101827]">
              Student enrollment
            </h2>
            <p className="text-sm text-[#6B7280]">
              Enroll a student in a repair course.
            </p>
          </div>
        </header>

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <span className="text-sm font-medium text-red-700">{error}</span>
          </div>
        )}

        {/* ==== SECTION: Contact details ==== */}
        <SectionLabel label="Contact details" />
        <div className="mb-6 grid gap-5 sm:grid-cols-2">

          <div>
            <label htmlFor="s-name" className={labelBase}>Full name *</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <User className="h-4 w-4" />
              </span>
              <input
                id="s-name"
                type="text"
                autoComplete="name"
                className={inputBase}
                placeholder="Fatima Ali"
                value={form.fullName}
                onChange={set('fullName')}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="s-phone" className={labelBase}>Phone number *</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Phone className="h-4 w-4" />
              </span>
              <input
                id="s-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                className={inputBase}
                placeholder="+252 61 2116161"
                value={form.phone}
                onChange={set('phone')}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="s-email" className={labelBase}>
              Email <span className="font-normal normal-case tracking-normal text-[#9CA3AF]">(optional)</span>
            </label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Mail className="h-4 w-4" />
              </span>
              <input
                id="s-email"
                type="email"
                autoComplete="email"
                className={inputBase}
                placeholder="student@example.com"
                value={form.email}
                onChange={set('email')}
              />
            </div>
          </div>

          <div>
            <label htmlFor="s-address" className={labelBase}>
              Address <span className="font-normal normal-case tracking-normal text-[#9CA3AF]">(optional)</span>
            </label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Home className="h-4 w-4" />
              </span>
              <input
                id="s-address"
                type="text"
                autoComplete="street-address"
                className={inputBase}
                placeholder="Hodan District, Mogadishu"
                value={form.address}
                onChange={set('address')}
              />
            </div>
          </div>
        </div>

        {/* ==== SECTION: Course ==== */}
        <SectionLabel label="Course selection" />
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
          {courses.map((c) => {
            const Icon = c.icon
            const isActive = form.course === c.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setForm((f) => ({ ...f, course: c.id }))}
                className={`group relative rounded-2xl border-2 p-5 text-left transition ${
                  isActive
                    ? 'border-[#EB5E00] bg-[#FFF4EC]'
                    : 'border-[#E5E7EB] bg-white hover:border-[#0B03AF]/40 hover:bg-[#F7F8FC]'
                } ${focus}`}
              >
                {isActive && (
                  <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-[#EB5E00] text-white">
                    <Check className="h-3.5 w-3.5" strokeWidth={3.5} />
                  </span>
                )}
                <div className={`grid h-11 w-11 place-items-center rounded-xl ${
                  isActive ? 'bg-[#EB5E00] text-white' : 'bg-[#F3F4FF] text-[#0B03AF]'
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-black text-[#101827]">{c.label}</p>
                <p className="mt-0.5 font-mono text-[10px] font-bold text-[#9CA3AF]">{c.duration}</p>
              </button>
            )
          })}
        </div>

        {/* ==== SECTION: Training schedule ==== */}
        <SectionLabel label="Training schedule *" />
        <p className="-mt-1 mb-3 text-xs text-[#6B7280]">
          Click a day to pick a shift. Click again to remove it.
        </p>

        {/* Selected schedule summary */}
        {Object.keys(form.dayShifts).length > 0 && (
          <div className="mb-4 rounded-xl border border-[#E5E7EB] bg-[#F7F8FC] p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4A5568]">
                Selected schedule
              </p>
              <span className="font-mono text-[10px] font-bold text-[#9CA3AF]">
                {Object.keys(form.dayShifts).length} day(s)
              </span>
            </div>
            <div className="space-y-2">
              {Object.entries(form.dayShifts).map(([dayId, shiftId]) => (
                <div key={dayId} className="flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-[#EB5E00]" />
                    <div>
                      <p className="text-sm font-bold text-[#101827]">{getDay(dayId)?.label}</p>
                      <p className="font-mono text-[10px] text-[#6B7280]">{getShift(shiftId)?.time}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeDayShift(dayId)}
                    className={`rounded-lg p-1.5 text-[#9CA3AF] transition hover:bg-red-50 hover:text-red-600 ${focus}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Day grid */}
        <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {weekdays.map((day) => {
            const selectedShift = form.dayShifts[day.id]
            const isSelected = !!selectedShift
            const isPickerOpen = activeDayPicker === day.id

            return (
              <div key={day.id} className="space-y-2">
                <button
                  type="button"
                  onClick={() => onDayClick(day.id)}
                  className={`w-full rounded-xl border-2 p-3 text-center transition ${
                    isSelected
                      ? 'border-[#0B03AF] bg-[#0B03AF] text-white'
                      : 'border-[#E5E7EB] bg-white text-[#101827] hover:border-[#EB5E00]/40 hover:bg-[#FFF4EC]'
                  } ${focus}`}
                >
                  {isSelected && (
                    <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-[#EB5E00] text-white">
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                  )}
                  <p className="text-base font-black">{day.short}</p>
                  {isSelected ? (
                    <p className="mt-0.5 font-mono text-[9px] text-white/80">
                      {getShift(selectedShift)?.short}
                    </p>
                  ) : (
                    <p className="mt-0.5 font-mono text-[9px] text-[#9CA3AF]">
                      Select
                    </p>
                  )}
                </button>

                {/* Inline shift picker */}
                {isPickerOpen && !isSelected && (
                  <div className="space-y-1.5 rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-lg">
                    {shifts.map((s) => {
                      const Icon = s.icon
                      const available = s.seats > 0
                      return (
                        <button
                          key={s.id}
                          type="button"
                          disabled={!available}
                          onClick={() => onShiftPick(day.id, s.id)}
                          className={`flex w-full items-center gap-2 rounded-lg border p-2 text-left transition ${
                            available
                              ? 'border-[#E5E7EB] hover:border-[#0B03AF] hover:bg-[#F3F4FF]'
                              : 'cursor-not-allowed border-[#E5E7EB] bg-[#F7F8FC] opacity-50'
                          } ${focus}`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0 text-[#EB5E00]" />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[11px] font-bold text-[#101827]">
                              {s.time}
                            </p>
                            <p className="font-mono text-[9px] text-[#6B7280]">
                              {available ? `${s.seats} seats` : 'Full'}
                            </p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* ==== SECTION: Payment ==== */}
        <SectionLabel label="Payment & enrollment" />
        <div className="mb-6 grid gap-5 sm:grid-cols-2">

          <div>
            <label htmlFor="s-date" className={labelBase}>Enrollment date</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Calendar className="h-4 w-4" />
              </span>
              <input
                id="s-date"
                type="date"
                className={`${inputBase} pr-4`}
                value={form.enrolledDate}
                onChange={set('enrolledDate')}
                required
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-[#9CA3AF]">
              Defaults to today · editable
            </p>
          </div>

          <div>
            <label htmlFor="s-total" className={labelBase}>Course fee *</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <DollarSign className="h-4 w-4" />
              </span>
              <input
                id="s-total"
                type="number"
                inputMode="decimal"
                min={0}
                step="0.01"
                className={`${inputBase} pr-14`}
                placeholder="0.00"
                value={form.feeTotal}
                onChange={set('feeTotal')}
                required
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-[#9CA3AF]">
                USD
              </span>
            </div>
          </div>

          <div>
            <label htmlFor="s-paid" className={labelBase}>Amount paid now</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <CreditCard className="h-4 w-4" />
              </span>
              <input
                id="s-paid"
                type="number"
                inputMode="decimal"
                min={0}
                step="0.01"
                className={`${inputBase} pr-14`}
                placeholder="0.00"
                value={form.feePaid}
                onChange={set('feePaid')}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs font-bold text-[#9CA3AF]">
                USD
              </span>
            </div>
            {form.feeTotal && form.feePaid && Number(form.feePaid) < Number(form.feeTotal) && (
              <p className="mt-1.5 font-mono text-[10px] font-bold text-[#EB5E00]">
                Balance: ${(Number(form.feeTotal) - Number(form.feePaid)).toFixed(2)}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="s-pass" className={labelBase}>Portal password *</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <Lock className="h-4 w-4" />
              </span>
              <input
                id="s-pass"
                type="text"
                className={inputBase}
                placeholder="At least 6 characters"
                minLength={6}
                value={form.password}
                onChange={set('password')}
                required
              />
            </div>
            <p className="mt-1.5 font-mono text-[10px] text-[#9CA3AF]">
              Used by the student to sign in
            </p>
          </div>
        </div>

        {/* ==== SECTION: Extra ==== */}
        <SectionLabel label="Extra details" />
        <div className="mb-6 grid gap-5 sm:grid-cols-2">

          <div className="sm:col-span-1">
            <label htmlFor="s-hear" className={labelBase}>How did you hear about us?</label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <HelpCircle className="h-4 w-4" />
              </span>
              <select
                id="s-hear"
                className={`${inputBase} appearance-none pr-10`}
                value={form.howDidYouHear}
                onChange={set('howDidYouHear')}
              >
                <option value="">Select…</option>
                {hearOptions.map((o) => <option key={o}>{o}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
            </div>
          </div>

          <div className="sm:col-span-1">
            <label htmlFor="s-notes" className={labelBase}>
              Notes <span className="font-normal normal-case tracking-normal text-[#9CA3AF]">(optional)</span>
            </label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]">
                <FileText className="h-4 w-4" />
              </span>
              <input
                id="s-notes"
                type="text"
                className={inputBase}
                placeholder="Anything else…"
                value={form.notes}
                onChange={set('notes')}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-6">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
            Fields marked <span className="text-[#EB5E00]">*</span> are required
          </p>
          <div className="flex gap-2">
            <button
              type="reset"
              className={`rounded-xl border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-bold text-[#101827] transition hover:border-[#0B03AF] hover:text-[#0B03AF] ${focus}`}
            >
              Clear
            </button>
            <button
              type="submit"
              disabled={saving}
              className={`inline-flex items-center gap-2 rounded-xl bg-[#EB5E00] px-6 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(235,94,0,.22)] transition hover:-translate-y-0.5 hover:bg-[#D15500] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${focus}`}
            >
              {saving ? 'Enrolling…' : (
                <>Enroll student <ArrowRight className="h-4 w-4" /></>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="space-y-4">
        <SummaryCard icon={<GraduationCap className="h-5 w-5" />} tone="orange" title="Enrollment summary">
          <SummaryRow label="Student" value={form.fullName || '—'} />
          <SummaryRow label="Course" value={activeCourse?.label || '—'} />
          <SummaryRow label="Duration" value={activeCourse?.duration || '—'} />
          <SummaryRow
            label="Schedule"
            value={
              Object.keys(form.dayShifts).length
                ? `${Object.keys(form.dayShifts).length} day(s)`
                : '—'
            }
          />
          <SummaryRow label="Enrolled" value={form.enrolledDate || '—'} />
          <SummaryRow
            label="Fee"
            value={
              form.feeTotal
                ? `$${form.feeTotal}${form.feePaid ? ` · paid $${form.feePaid}` : ''}`
                : '—'
            }
          />
        </SummaryCard>

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[#EB5E00]" />
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#EB5E00]">
              What students get
            </p>
          </div>
          <ul className="mt-3 space-y-2.5">
            {[
              'Hands-on training on real devices.',
              'Certificate on completion.',
              'Access to course materials online.',
              'Support from certified instructors.',
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#4A5568]">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#FFF4EC] text-[#EB5E00]">
                  <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FC] p-5">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#EB5E00]" />
            <div>
              <p className="text-xs font-black text-[#101827]">Shift times</p>
              {shifts.map((s) => (
                <p key={s.id} className="mt-0.5 font-mono text-[11px] text-[#6B7280]">
                  {s.label} · {s.time}
                </p>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </form>
  )
}

/* =========================================================
   Student ID Card (shown after successful enrollment)
   ========================================================= */

function StudentIdCard({ student, cardRef, onDownload, onShare, onReset, getDay, getShift }) {
  const scheduleEntries = Object.entries(student.dayShifts || {})

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">

      {/* Card preview */}
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-10">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-500 text-white">
            <Check className="h-5 w-5" strokeWidth={3} />
          </span>
          <div>
            <p className="text-lg font-black text-[#101827]">Registration successful</p>
            <p className="text-sm text-[#6B7280]">
              The student ID card is ready to download and share.
            </p>
          </div>
        </div>

        {/* ID CARD */}
        <div ref={cardRef} className="mx-auto max-w-md overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_20px_50px_-20px_rgba(16,24,39,.25)]">

          {/* Card header */}
          <div className="flex items-center justify-between bg-[#0B03AF] px-5 py-3 text-white">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-white text-[#0B03AF]">
                <span className="text-[10px] font-black">KX</span>
              </div>
              <div>
                <p className="text-xs font-black tracking-tight">KIFAAX</p>
                <p className="text-[9px] font-bold tracking-wider text-white/70">
                  TRAINING ACADEMY
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[9px] font-bold uppercase tracking-wider text-white/60">ID</p>
              <p className="font-mono text-xs font-bold">{student.registrationNumber}</p>
            </div>
          </div>

          {/* Card body */}
          <div className="p-5">

            <div className="border-b border-[#E5E7EB] pb-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">Student</p>
              <p className="mt-0.5 text-base font-black text-[#101827]">{student.fullName}</p>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-[#6B7280]">
                <Phone className="h-3 w-3 text-[#EB5E00]" />
                {student.phone}
              </div>
            </div>

            {/* Course */}
            <div className="mt-3 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#FFF4EC] text-[#EB5E00]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">Course</p>
                <p className="text-sm font-black text-[#101827]">{student.courseLabel}</p>
              </div>
            </div>

            {/* Schedule */}
            {scheduleEntries.length > 0 && (
              <div className="mt-4 rounded-xl bg-[#F7F8FC] p-3">
                <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                  <Clock className="h-3 w-3 text-[#EB5E00]" /> Training schedule
                </p>
                <div className="space-y-1">
                  {scheduleEntries.slice(0, 3).map(([dayId, shiftId]) => (
                    <div key={dayId} className="flex items-center justify-between text-xs">
                      <span className="text-[#6B7280]">{getDay(dayId)?.label}</span>
                      <span className="font-mono font-bold text-[#101827]">
                        {getShift(shiftId)?.short}
                      </span>
                    </div>
                  ))}
                  {scheduleEntries.length > 3 && (
                    <p className="pt-1 text-center font-mono text-[10px] text-[#9CA3AF]">
                      +{scheduleEntries.length - 3} more day(s)
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-[#E5E7EB] pt-3">
              <div>
                <p className="font-mono text-[9px] text-[#9CA3AF]">
                  Enrolled {student.registrationDate}
                </p>
                <p className="font-mono text-[9px] text-[#9CA3AF]">
                  kifaaxcomputers.com
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                ACTIVE
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <aside className="space-y-4">

        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#EB5E00]">
            Next steps
          </p>
          <div className="mt-3 space-y-2">
            <button
              onClick={onDownload}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B03AF] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#09028A] ${focus}`}
            >
              <Download className="h-4 w-4" /> Download ID card
            </button>
            <button
              onClick={onShare}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-600 ${focus}`}
            >
              <MessageCircle className="h-4 w-4" /> Share on WhatsApp
            </button>
            <button
              onClick={onReset}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-bold text-[#101827] transition hover:border-[#0B03AF] hover:text-[#0B03AF] ${focus}`}
            >
              <Users className="h-4 w-4" /> Register another student
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FC] p-5">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EB5E00]" />
            <div>
              <p className="text-xs font-black text-[#101827]">Bakaraha, Mogadishu</p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">Sat–Thu · 7:30 AM – 5:30 PM</p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">Friday · Closed</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  )
}

/* =========================================================
   Shared small components
   ========================================================= */

function SectionLabel({ label }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#EB5E00]">
        {label}
      </p>
      <span className="h-px flex-1 bg-[#E5E7EB]" />
    </div>
  )
}

function SummaryCard({ icon, tone = 'blue', title, children }) {
  const tones = {
    blue: 'bg-[#F3F4FF] text-[#0B03AF]',
    orange: 'bg-[#FFF4EC] text-[#EB5E00]',
  }
  return (
    <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5">
      <div className="flex items-center gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
          {icon}
        </span>
        <h3 className="text-sm font-black tracking-tight text-[#101827]">{title}</h3>
      </div>
      <dl className="mt-4 space-y-2.5 border-t border-[#E5E7EB] pt-4">
        {children}
      </dl>
    </div>
  )
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3 text-xs">
      <dt className="text-[#6B7280]">{label}</dt>
      <dd className="truncate text-right font-bold text-[#101827]">{value}</dd>
    </div>
  )
}