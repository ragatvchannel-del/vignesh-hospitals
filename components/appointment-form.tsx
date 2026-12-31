"use client"

import type React from "react"
import { useState, useRef } from "react"
import { StaffPanel } from "@/components/staff-panel"
import { ONLINE_CONSULTATION_URL } from "@/lib/online-consultation"

const TREATMENTS = [
  "Asthma",
  "Kidney Stones",
  "Arthritis",
  "Piles",
  "Skin Diseases",
  "Hair Problems",
  "Infertility",
  "Digestive Problems",
  "General consultation",
  "Impotency",
  "Others",
] as const

const GENDERS = ["Female", "Male", "Other", "Prefer not to say"] as const

const BRANCHES = [
  {
    label: "Vignesh Hospital - 2nd Agraharam Branch",
    wa: "919487161797",
  },
  {
    label: "Vignesh Hospital - Junction Branch",
    wa: "919616213713",
  },
] as const

interface AppointmentFormProps {
  doctorName?: string
  doctorWhatsapp?: string
}

type FieldKey = "name" | "age" | "gender" | "phone" | "address" | "treatment" | "date" | "time"

export function AppointmentForm({ doctorName, doctorWhatsapp }: AppointmentFormProps = {}) {
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [gender, setGender] = useState("")
  const [phone, setPhone] = useState("")
  const [wa, setWa] = useState("")
  const [address, setAddress] = useState("")
  const [treatment, setTreatment] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [msg, setMsg] = useState("")

  const [errors, setErrors] = useState<Partial<Record<FieldKey, boolean>>>({})
  const [enquiryMessage, setEnquiryMessage] = useState<string | null>(null)
  const [waLink, setWaLink] = useState<string | null>(null)

  const nameRef = useRef<HTMLInputElement>(null)
  const ageRef = useRef<HTMLInputElement>(null)
  const genderRef = useRef<HTMLSelectElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const addressRef = useRef<HTMLTextAreaElement>(null)
  const treatmentRef = useRef<HTMLInputElement>(null)
  const dateRef = useRef<HTMLInputElement>(null)
  const timeRef = useRef<HTMLInputElement>(null)
  const branchFirstBtnRef = useRef<HTMLButtonElement>(null)

  const validators: Record<FieldKey, (v: string) => boolean> = {
    name: (v) => v.trim().length >= 2,
    age: (v) => v !== "" && Number(v) >= 0 && Number(v) <= 120,
    gender: (v) => v !== "",
    phone: (v) => v.replace(/\D/g, "").length >= 10,
    address: (v) => v.trim().length >= 5,
    treatment: (v) => v !== "",
    date: (v) => v !== "",
    time: (v) => v !== "",
  }

  const clearErrorIfValid = (field: FieldKey, value: string) => {
    if (errors[field] && validators[field](value)) {
      setErrors((prev) => ({ ...prev, [field]: false }))
    }
  }

  const validate = (): boolean => {
    const values: Record<FieldKey, string> = {
      name,
      age,
      gender,
      phone,
      address,
      treatment,
      date,
      time,
    }
    const refs: Record<FieldKey, React.RefObject<HTMLElement | null>> = {
      name: nameRef,
      age: ageRef,
      gender: genderRef,
      phone: phoneRef,
      address: addressRef,
      treatment: treatmentRef,
      date: dateRef,
      time: timeRef,
    }

    const nextErrors: Partial<Record<FieldKey, boolean>> = {}
    let firstInvalid: FieldKey | null = null

    for (const key of Object.keys(validators) as FieldKey[]) {
      const bad = !validators[key](values[key])
      nextErrors[key] = bad
      if (bad && !firstInvalid) {
        firstInvalid = key
      }
    }

    setErrors(nextErrors)

    if (firstInvalid) {
      refs[firstInvalid].current?.focus()
      return false
    }
    return true
  }

  const openWhatsApp = (targetWa: string, message: string) => {
    const cleanNumber = targetWa.replace(/\D/g, "")
    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
    setWaLink(url)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const dateText = date
      ? new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "Flexible"

    const lines = [
      "Appointment enquiry",
      "",
      ...(doctorName ? [`Doctor: Dr. ${doctorName}`] : []),
      `Patient: ${name.trim()}`,
      `Age: ${age.trim()}`,
      `Gender: ${gender}`,
      `Phone: ${phone.trim()}`,
      `WhatsApp: ${wa.trim() || "Same as phone"}`,
      `Address: ${address.trim()}`,
      `Treatment: ${treatment}`,
      `Preferred date: ${dateText}`,
      `Preferred time: ${time || "Any time"}`,
      `Message: ${msg.trim() || "-"}`,
    ]

    const message = lines.join("\n")
    setEnquiryMessage(message)
    setWaLink(null)

    if (doctorWhatsapp) {
      openWhatsApp(doctorWhatsapp, message)
      return
    }

    setTimeout(() => {
      branchFirstBtnRef.current?.focus()
    }, 0)
  }

  const inputBaseClass =
    "w-full text-base text-gray-900 bg-[#FBF7F2] border-[1.5px] rounded-xl px-3.5 py-3 min-h-[48px] transition-colors placeholder:text-gray-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus:border-green-700"

  return (
    <div className="w-full max-w-[600px] mx-auto">
      <form
        id="enquiry"
        onSubmit={handleSubmit}
        noValidate
        className="bg-white border border-gray-200 rounded-[20px] p-5 sm:p-7 shadow-sm"
      >
        <p className="text-[13px] text-gray-500 mb-[18px]">
          <span className="text-[#B3261E] mr-0.5">*</span> Required fields
        </p>

        {/* Patient name */}
        <div className="mb-[18px]">
          <label htmlFor="name" className="block font-bold text-[15px] text-gray-900 mb-1.5">
            Patient name<span className="text-[#B3261E] ml-0.5">*</span>
          </label>
          <input
            ref={nameRef}
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter full name"
            required
            value={name}
            aria-invalid={errors.name ? "true" : "false"}
            onChange={(e) => {
              setName(e.target.value)
              clearErrorIfValid("name", e.target.value)
            }}
            className={`${inputBaseClass} ${errors.name ? "border-[#B3261E]" : "border-gray-200"}`}
          />
          {errors.name && (
            <p className="text-[#B3261E] text-[13px] mt-1.5">Please enter the patient&apos;s name.</p>
          )}
        </div>

        {/* Age & Gender */}
        <div className="grid grid-cols-1 min-[381px]:grid-cols-2 gap-3 mb-[18px]">
          <div>
            <label htmlFor="age" className="block font-bold text-[15px] text-gray-900 mb-1.5">
              Age (years)<span className="text-[#B3261E] ml-0.5">*</span>
            </label>
            <input
              ref={ageRef}
              id="age"
              name="age"
              type="number"
              inputMode="numeric"
              min={0}
              max={120}
              placeholder="e.g. 35"
              required
              value={age}
              aria-invalid={errors.age ? "true" : "false"}
              onChange={(e) => {
                setAge(e.target.value)
                clearErrorIfValid("age", e.target.value)
              }}
              className={`${inputBaseClass} ${errors.age ? "border-[#B3261E]" : "border-gray-200"}`}
            />
            {errors.age && (
              <p className="text-[#B3261E] text-[13px] mt-1.5">Enter an age between 0 and 120.</p>
            )}
          </div>

          <div>
            <label htmlFor="gender" className="block font-bold text-[15px] text-gray-900 mb-1.5">
              Gender<span className="text-[#B3261E] ml-0.5">*</span>
            </label>
            <select
              ref={genderRef}
              id="gender"
              name="gender"
              required
              value={gender}
              aria-invalid={errors.gender ? "true" : "false"}
              onChange={(e) => {
                setGender(e.target.value)
                clearErrorIfValid("gender", e.target.value)
              }}
              className={`${inputBaseClass} ${errors.gender ? "border-[#B3261E]" : "border-gray-200"}`}
            >
              <option value="">Select</option>
              {GENDERS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            {errors.gender && <p className="text-[#B3261E] text-[13px] mt-1.5">Choose an option.</p>}
          </div>
        </div>

        {/* Phone number */}
        <div className="mb-[18px]">
          <label htmlFor="phone" className="block font-bold text-[15px] text-gray-900 mb-1.5">
            Phone number<span className="text-[#B3261E] ml-0.5">*</span>
          </label>
          <input
            ref={phoneRef}
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Enter phone number"
            required
            value={phone}
            aria-invalid={errors.phone ? "true" : "false"}
            onChange={(e) => {
              setPhone(e.target.value)
              clearErrorIfValid("phone", e.target.value)
            }}
            className={`${inputBaseClass} ${errors.phone ? "border-[#B3261E]" : "border-gray-200"}`}
          />
          {errors.phone && (
            <p className="text-[#B3261E] text-[13px] mt-1.5">
              Enter a valid phone number with at least 10 digits.
            </p>
          )}
        </div>

        {/* WhatsApp number (optional) */}
        <div className="mb-[18px]">
          <label htmlFor="wa" className="block font-bold text-[15px] text-gray-900 mb-1.5">
            WhatsApp number <span className="font-medium text-gray-500 text-sm">(optional)</span>
          </label>
          <input
            id="wa"
            name="wa"
            type="tel"
            inputMode="tel"
            placeholder="If different from phone"
            value={wa}
            onChange={(e) => setWa(e.target.value)}
            className={`${inputBaseClass} border-gray-200`}
          />
        </div>

        {/* Address */}
        <div className="mb-[18px]">
          <label htmlFor="address" className="block font-bold text-[15px] text-gray-900 mb-1.5">
            Address<span className="text-[#B3261E] ml-0.5">*</span>
          </label>
          <textarea
            ref={addressRef}
            id="address"
            name="address"
            rows={3}
            placeholder="Enter your address"
            required
            value={address}
            aria-invalid={errors.address ? "true" : "false"}
            onChange={(e) => {
              setAddress(e.target.value)
              clearErrorIfValid("address", e.target.value)
            }}
            className={`${inputBaseClass} min-h-[96px] resize-y ${errors.address ? "border-[#B3261E]" : "border-gray-200"}`}
          />
          {errors.address && (
            <p className="text-[#B3261E] text-[13px] mt-1.5">Please add your address.</p>
          )}
        </div>

        {/* Treatment chips */}
        <fieldset className="mb-[18px]">
          <legend className="font-bold text-[15px] text-gray-900 mb-2">
            What would you like help with?<span className="text-[#B3261E] ml-0.5">*</span>
          </legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-describedby="treat-err">
            {TREATMENTS.map((item, idx) => {
              const checked = treatment === item
              return (
                <div key={item} className="relative">
                  <input
                    ref={idx === 0 ? treatmentRef : undefined}
                    type="radio"
                    id={`t-${idx}`}
                    name="treatment"
                    value={item}
                    checked={checked}
                    onChange={(e) => {
                      setTreatment(e.target.value)
                      setErrors((prev) => ({ ...prev, treatment: false }))
                    }}
                    className="peer sr-only"
                  />
                  <label
                    htmlFor={`t-${idx}`}
                    className={`inline-flex items-center min-h-[42px] px-3.5 rounded-full border-[1.5px] text-[14px] font-medium cursor-pointer select-none transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-amber-400 ${
                      checked
                        ? "bg-green-700 border-green-700 text-white"
                        : "bg-[#FBF7F2] border-gray-200 text-gray-900 hover:border-green-600"
                    }`}
                  >
                    {item}
                  </label>
                </div>
              )
            })}
          </div>
          {errors.treatment && (
            <p id="treat-err" className="text-[#B3261E] text-[13px] mt-1.5">
              Choose the area you want to enquire about.
            </p>
          )}
        </fieldset>

        {/* Preferred date & time */}
        <div className="grid grid-cols-1 min-[381px]:grid-cols-2 gap-3 mb-[18px]">
          <div>
            <label htmlFor="date" className="block font-bold text-[15px] text-gray-900 mb-1.5">
              Preferred date<span className="text-[#B3261E] ml-0.5">*</span>
            </label>
            <input
              ref={dateRef}
              id="date"
              name="date"
              type="date"
              required
              value={date}
              aria-invalid={errors.date ? "true" : "false"}
              onChange={(e) => {
                setDate(e.target.value)
                clearErrorIfValid("date", e.target.value)
              }}
              className={`${inputBaseClass} ${errors.date ? "border-[#B3261E]" : "border-gray-200"}`}
            />
            {errors.date && (
              <p className="text-[#B3261E] text-[13px] mt-1.5">Choose a preferred date.</p>
            )}
          </div>

          <div>
            <label htmlFor="time" className="block font-bold text-[15px] text-gray-900 mb-1.5">
              Preferred time<span className="text-[#B3261E] ml-0.5">*</span>
            </label>
            <input
              ref={timeRef}
              id="time"
              name="time"
              type="time"
              required
              value={time}
              aria-invalid={errors.time ? "true" : "false"}
              onChange={(e) => {
                setTime(e.target.value)
                clearErrorIfValid("time", e.target.value)
              }}
              className={`${inputBaseClass} ${errors.time ? "border-[#B3261E]" : "border-gray-200"}`}
            />
            {errors.time && (
              <p className="text-[#B3261E] text-[13px] mt-1.5">Choose a preferred time.</p>
            )}
          </div>
        </div>

        {/* Message (optional) */}
        <div className="mb-[18px]">
          <label htmlFor="msg" className="block font-bold text-[15px] text-gray-900 mb-1.5">
            Message <span className="font-medium text-gray-500 text-sm">(optional)</span>
          </label>
          <textarea
            id="msg"
            name="msg"
            rows={4}
            placeholder="Anything else you'd like us to know?"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            className={`${inputBaseClass} min-h-[96px] resize-y border-gray-200`}
          />
        </div>

        <p className="text-sm text-gray-500 text-center mt-3.5 mb-3">
          Your questions matter. Our care team will listen, answer your concerns, and help you choose the next step.
        </p>

        <button
          type="submit"
          className="w-full min-h-[54px] rounded-[14px] bg-[#25D366] hover:brightness-95 text-[#0B2A16] font-extrabold text-base flex items-center justify-center gap-2.5 cursor-pointer transition-[filter]"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-[22px] h-[22px] shrink-0"
          >
            <path d="M3 21l1.6-4.7A9 9 0 1 1 8.3 19.6L3 21z" />
            <path
              d="M9 10c0 2.8 2.2 5 5 5l1-1.2-2-1-.8.8c-1-.4-2-1.4-2.4-2.4l.8-.8-1-2L9 10z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
          Continue in WhatsApp
        </button>

        {/* Branch choice card (shown after form validation when no single doctorWhatsapp is specified) */}
        {enquiryMessage && !doctorWhatsapp && (
          <div
            id="branch-card"
            className="mt-4 p-4 border border-gray-200 rounded-2xl bg-[#FBF7F2]"
          >
            <p className="font-bold text-gray-900 mb-2.5">Choose where to send your enquiry</p>
            <div className="grid gap-2">
              {BRANCHES.map((branch, idx) => (
                <button
                  key={branch.wa}
                  ref={idx === 0 ? branchFirstBtnRef : undefined}
                  type="button"
                  onClick={() => openWhatsApp(branch.wa, enquiryMessage)}
                  className="min-h-[46px] px-4 rounded-xl border-[1.5px] border-green-700 bg-green-700 hover:bg-green-800 text-white font-bold text-[15px] cursor-pointer transition-colors"
                >
                  {branch.label}
                </button>
              ))}
              <a
                href={ONLINE_CONSULTATION_URL}
                className="min-h-[46px] px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-[15px] flex items-center justify-center text-center transition-colors"
              >
                Online Doctor Consultation - See fee and book
              </a>
            </div>
            {waLink && (
              <p className="text-[13px] text-gray-600 mt-3">
                WhatsApp opens with the enquiry ready to send.
                <br />
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-700 font-bold underline"
                >
                  Tap here to open WhatsApp
                </a>
              </p>
            )}
          </div>
        )}

        {/* Direct WhatsApp status when doctorWhatsapp is provided */}
        {enquiryMessage && doctorWhatsapp && waLink && (
          <div
            role="status"
            className="mt-4 p-4 rounded-xl bg-[#FBF7F2] border border-green-300 text-sm text-gray-800"
          >
            Opening WhatsApp with your details. Send the message there to reach our team.
            <br />
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 font-bold text-green-700 underline"
            >
              Tap here to open WhatsApp
            </a>
          </div>
        )}
      </form>

      <blockquote className="mt-5 py-4 px-[18px] border-l-[3px] border-green-600 bg-white rounded-r-xl text-gray-800 text-[15px] shadow-sm">
        Taking care of yourself starts with one small step. Our team is here to listen and guide you with care.
      </blockquote>

      <StaffPanel />
    </div>
  )
}
