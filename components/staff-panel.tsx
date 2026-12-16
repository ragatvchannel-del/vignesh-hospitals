"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"

const ADMIN_PASSWORD = "raga1234"

function formatReplyDate(s: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "")
  if (!m) return s || "[date]"
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  return (
    d.toLocaleDateString("en-GB", { weekday: "long" }) +
    ", " +
    d.getDate() +
    " " +
    d.toLocaleDateString("en-GB", { month: "long" }) +
    " " +
    d.getFullYear()
  )
}

function formatReplyTime(s: string): string {
  const m = /^(\d{1,2}):(\d{2})/.exec(s || "")
  if (!m) return s || "[time]"
  const h = Number(m[1])
  return ((h % 12) || 12) + ":" + m[2] + " " + (h >= 12 ? "PM" : "AM")
}

export function StaffPanel() {
  const [isOpen, setIsOpen] = useState(false)
  const [authed, setAuthed] = useState(false)

  // Login state
  const [pw, setPw] = useState("")
  const [pwErr, setPwErr] = useState(false)
  const pwRef = useRef<HTMLInputElement>(null)

  // Send a message state
  const [paste, setPaste] = useState("")
  const [pasteErr, setPasteErr] = useState(false)
  const [sn, setSn] = useState("")
  const [sp, setSp] = useState("")
  const [spErr, setSpErr] = useState(false)
  const [sm, setSm] = useState("")
  const [smErr, setSmErr] = useState(false)
  const [sendWaUrl, setSendWaUrl] = useState<string | null>(null)

  // Product order state
  const [od, setOd] = useState("")
  const [op, setOp] = useState("")
  const [opErr, setOpErr] = useState(false)
  const [ot, setOt] = useState("")
  const [otErr, setOtErr] = useState(false)
  const [oq, setOq] = useState("1")
  const [orAmt, setOrAmt] = useState("0")
  const [on, setOn] = useState("")
  const [onErr, setOnErr] = useState(false)
  const [ophone, setOphone] = useState("")
  const [ophoneErr, setOphoneErr] = useState(false)
  const [oaddr, setOaddr] = useState("")
  const [oaddrErr, setOaddrErr] = useState(false)
  const [onote, setOnote] = useState("Your delivery will reach soon!")
  const [orderWaUrl, setOrderWaUrl] = useState<string | null>(null)

  const opRef = useRef<HTMLInputElement>(null)
  const otRef = useRef<HTMLInputElement>(null)
  const onRef = useRef<HTMLInputElement>(null)
  const ophoneRef = useRef<HTMLInputElement>(null)
  const oaddrRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    setOd(new Date().toLocaleDateString("en-CA"))

    const syncHash = () => {
      const open = window.location.hash === "#admin"
      setIsOpen(open)
      if (open && !authed) {
        setTimeout(() => pwRef.current?.focus(), 0)
      }
    }

    syncHash()
    window.addEventListener("hashchange", syncHash)
    return () => window.removeEventListener("hashchange", syncHash)
  }, [authed])

  const openPanel = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.history.replaceState(null, "", "#admin")
    setIsOpen(true)
    if (!authed) {
      setTimeout(() => pwRef.current?.focus(), 0)
    }
  }

  const closePanel = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.history.replaceState(null, "", window.location.pathname + window.location.search)
    setIsOpen(false)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    const ok = pw === ADMIN_PASSWORD
    setPwErr(!ok)
    if (ok) {
      setAuthed(true)
      setPw("")
    } else {
      pwRef.current?.focus()
    }
  }

  const handleGenerateReply = () => {
    if (!paste.trim()) {
      setPasteErr(true)
      return
    }
    setPasteErr(false)

    const get = (k: string) => {
      const m = paste.match(new RegExp(`^\\s*${k}\\s*:\\s*(.*)$`, "mi"))
      return m ? m[1].trim() : ""
    }

    const patientName = get("Name") || get("Patient name") || get("Patient")
    const treatment = get("Treatment") || get("Help needed with")
    const date = get("Preferred date")
    const time = get("Preferred time")

    let num = get("WhatsApp").replace(/\D/g, "")
    if (num.length < 10) num = get("Phone").replace(/\D/g, "")
    if (num.length === 10) num = "91" + num

    setSn(patientName)
    setSp(num)

    const reply = [
      `Hello ${patientName || "[patient name]"},`,
      "",
      "This message is from Vignesh Hospital. We have now confirmed your appointment.",
      "",
      "Appointment · Confirmed",
      `Treatment · ${treatment || "[treatment]"}`,
      `Date · ${formatReplyDate(date)}`,
      `Time · ${formatReplyTime(time)}`,
      "",
      "If you need to reschedule, please reply to this message.",
      "",
      "Kind regards,",
      "Dr. Ragavendra Balaji",
      "Vignesh Hospital",
    ].join("\n")

    setSm(reply)
    setSpErr(false)
    setSmErr(false)
  }

  const handleSendSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const digits = sp.replace(/\D/g, "")
    const badPhone = digits.length < 10
    const badMsg = sm.trim() === ""
    setSpErr(badPhone)
    setSmErr(badMsg)
    if (badPhone || badMsg) return

    const url = `https://wa.me/${digits}?text=${encodeURIComponent(sm.trim())}`
    setSendWaUrl(url)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const badOp = op.trim() === ""
    const badOt = ot.trim() === ""
    const badOn = on.trim() === ""
    const badOphone = ophone.trim() === ""
    const badOaddr = oaddr.trim() === ""

    setOpErr(badOp)
    setOtErr(badOt)
    setOnErr(badOn)
    setOphoneErr(badOphone)
    setOaddrErr(badOaddr)

    if (badOp) {
      opRef.current?.focus()
      return
    }
    if (badOt) {
      otRef.current?.focus()
      return
    }
    if (badOn) {
      onRef.current?.focus()
      return
    }
    if (badOphone) {
      ophoneRef.current?.focus()
      return
    }
    if (badOaddr) {
      oaddrRef.current?.focus()
      return
    }

    const orderDate = od
      ? new Date(`${od}T00:00:00`).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "[order date]"

    const total = Number(ot) || 0
    const qty = Number(oq) || 1
    const received = Number(orAmt) || 0
    const balance = total - received

    let num = ophone.replace(/\D/g, "")
    if (num.length === 10) num = "91" + num

    const message = [
      "Order details – Vignesh Hospital",
      "",
      `Order date: ${orderDate}`,
      `Product: ${op.trim()}`,
      `Quantity: ${qty}`,
      `Customer name: ${on.trim()}`,
      `Phone: ${ophone.trim()}`,
      `Delivery address: ${oaddr.trim()}`,
      `Advance amount: ₹${received}`,
      `Balance: ₹${balance}`,
      `Total: ₹${total}`,
      "",
      `Note: ${onote.trim()}`,
    ].join("\n")

    const url = `https://wa.me/${num}?text=${encodeURIComponent(message)}`
    setOrderWaUrl(url)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const inputClass =
    "w-full text-base text-gray-900 bg-[#FBF7F2] border-[1.5px] border-gray-200 rounded-xl px-3.5 py-3 min-h-[48px] transition-colors placeholder:text-gray-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus:border-green-700"

  const primaryBtnClass =
    "min-h-[46px] px-[18px] rounded-xl border-[1.5px] border-green-700 bg-green-700 hover:bg-green-800 text-white font-bold cursor-pointer transition-colors"

  const ghostBtnClass =
    "min-h-[46px] px-[18px] rounded-xl border-[1.5px] border-green-700 bg-transparent hover:bg-green-50 text-green-700 font-bold cursor-pointer transition-colors"

  return (
    <>
      <div className="text-center text-[13px] text-gray-500 mt-6">
        <a href="#admin" onClick={openPanel} className="text-gray-500 hover:text-gray-700 underline">
          Staff login
        </a>
      </div>

      {isOpen && (
        <section
          id="admin"
          className="mt-7 bg-white border border-gray-200 rounded-[20px] p-5 sm:p-6 shadow-sm"
        >
          <a
            href="#"
            onClick={closePanel}
            className="text-sm text-gray-500 hover:text-gray-700 underline inline-block mb-3"
          >
            ← Back to enquiry form
          </a>

          {!authed ? (
            <div>
              <h2 className="text-2xl font-bold text-green-900 mb-3.5">Admin login</h2>
              <form onSubmit={handleLogin} noValidate>
                <label htmlFor="pw" className="block font-bold text-[15px] text-gray-900 mb-1.5">
                  Password
                </label>
                <input
                  ref={pwRef}
                  id="pw"
                  type="password"
                  autoComplete="current-password"
                  placeholder="Enter password"
                  value={pw}
                  aria-invalid={pwErr ? "true" : "false"}
                  onChange={(e) => {
                    setPw(e.target.value)
                    if (pwErr) setPwErr(false)
                  }}
                  className={`${inputClass} ${pwErr ? "border-[#B3261E]" : ""}`}
                />
                {pwErr && <p className="text-[#B3261E] text-[13px] mt-1.5">Incorrect password.</p>}
                <button type="submit" className={`${primaryBtnClass} mt-3 w-full`}>
                  Log in
                </button>
              </form>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold text-green-900 mb-3.5">Send a message</h2>
              <div className="flex flex-wrap gap-2 mb-3">
                <button
                  type="button"
                  onClick={() => setAuthed(false)}
                  className={ghostBtnClass}
                >
                  Log out
                </button>
              </div>

              <form onSubmit={handleSendSubmit} noValidate className="mb-5">
                <label htmlFor="paste" className="block font-bold text-[15px] text-gray-900 mb-1.5">
                  Paste the enquiry
                </label>
                <textarea
                  id="paste"
                  rows={6}
                  placeholder="Paste the appointment enquiry here"
                  value={paste}
                  onChange={(e) => {
                    setPaste(e.target.value)
                    if (pasteErr && e.target.value.trim()) setPasteErr(false)
                  }}
                  className={`${inputClass} min-h-[96px] resize-y`}
                />
                {pasteErr && (
                  <p className="text-[#B3261E] text-[13px] mt-1.5">
                    This does not look like an enquiry. Paste the full text, including the Patient line.
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleGenerateReply}
                  className={`${ghostBtnClass} mt-2.5 w-full`}
                >
                  Generate reply
                </button>

                <label htmlFor="sn" className="block font-bold text-[15px] text-gray-900 mt-4 mb-1.5">
                  Patient name
                </label>
                <input
                  id="sn"
                  type="text"
                  placeholder="Patient name"
                  value={sn}
                  onChange={(e) => setSn(e.target.value)}
                  className={inputClass}
                />

                <label htmlFor="sp" className="block font-bold text-[15px] text-gray-900 mt-3 mb-1.5">
                  WhatsApp number (with country code)
                </label>
                <input
                  id="sp"
                  type="tel"
                  inputMode="tel"
                  placeholder="e.g. 919626361797"
                  value={sp}
                  onChange={(e) => {
                    setSp(e.target.value)
                    if (spErr && e.target.value.replace(/\D/g, "").length >= 10) setSpErr(false)
                  }}
                  className={`${inputClass} ${spErr ? "border-[#B3261E]" : ""}`}
                />
                {spErr && (
                  <p className="text-[#B3261E] text-[13px] mt-1.5">
                    Enter a number with country code and at least 10 digits.
                  </p>
                )}

                <label htmlFor="sm" className="block font-bold text-[15px] text-gray-900 mt-3 mb-1.5">
                  Reply message
                </label>
                <textarea
                  id="sm"
                  rows={8}
                  placeholder="Type the message for the patient"
                  value={sm}
                  onChange={(e) => {
                    setSm(e.target.value)
                    if (smErr && e.target.value.trim()) setSmErr(false)
                  }}
                  className={`${inputClass} min-h-[96px] resize-y ${smErr ? "border-[#B3261E]" : ""}`}
                />
                {smErr && <p className="text-[#B3261E] text-[13px] mt-1.5">Write a message.</p>}

                <button type="submit" className={`${primaryBtnClass} mt-3 w-full`}>
                  Send on WhatsApp
                </button>

                {sendWaUrl && (
                  <p className="text-[13px] text-gray-600 mt-3">
                    WhatsApp opens with the message ready. Press send there.
                    <br />
                    <a
                      href={sendWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-700 font-bold underline"
                    >
                      Tap here to open WhatsApp
                    </a>
                  </p>
                )}
              </form>

              <form
                onSubmit={handleOrderSubmit}
                noValidate
                className="mt-6 pt-5 border-t border-gray-200"
              >
                <h3 className="text-xl font-bold text-green-900 mb-3">
                  Product order (cash on delivery)
                </h3>

                <label htmlFor="od" className="block font-bold text-[15px] text-gray-900 mb-1.5">
                  Order date
                </label>
                <input
                  id="od"
                  type="date"
                  value={od}
                  onChange={(e) => setOd(e.target.value)}
                  className={inputClass}
                />

                <label htmlFor="op" className="block font-bold text-[15px] text-gray-900 mt-3 mb-1.5">
                  Product name<span className="text-[#B3261E] ml-0.5">*</span>
                </label>
                <input
                  ref={opRef}
                  id="op"
                  type="text"
                  placeholder="Enter product name"
                  value={op}
                  onChange={(e) => {
                    setOp(e.target.value)
                    setOpErr(e.target.value.trim() === "")
                  }}
                  className={`${inputClass} ${opErr ? "border-[#B3261E]" : ""}`}
                />
                {opErr && <p className="text-[#B3261E] text-[13px] mt-1.5">Enter the product name.</p>}

                <div className="grid grid-cols-1 min-[381px]:grid-cols-2 gap-3 mt-3">
                  <div>
                    <label htmlFor="ot" className="block font-bold text-[15px] text-gray-900 mb-1.5">
                      Total charge (₹)<span className="text-[#B3261E] ml-0.5">*</span>
                    </label>
                    <input
                      ref={otRef}
                      id="ot"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      placeholder="e.g. 500"
                      value={ot}
                      onChange={(e) => {
                        setOt(e.target.value)
                        setOtErr(e.target.value.trim() === "")
                      }}
                      className={`${inputClass} ${otErr ? "border-[#B3261E]" : ""}`}
                    />
                    {otErr && (
                      <p className="text-[#B3261E] text-[13px] mt-1.5">Enter the total charge.</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="oq" className="block font-bold text-[15px] text-gray-900 mb-1.5">
                      Quantity
                    </label>
                    <input
                      id="oq"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      value={oq}
                      onChange={(e) => setOq(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label htmlFor="or" className="block font-bold text-[15px] text-gray-900 mb-1.5">
                    Amount received (₹)
                  </label>
                  <input
                    id="or"
                    type="number"
                    inputMode="decimal"
                    min={0}
                    value={orAmt}
                    onChange={(e) => setOrAmt(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <label htmlFor="on" className="block font-bold text-[15px] text-gray-900 mt-3 mb-1.5">
                  Customer name<span className="text-[#B3261E] ml-0.5">*</span>
                </label>
                <input
                  ref={onRef}
                  id="on"
                  type="text"
                  placeholder="Enter customer name"
                  value={on}
                  onChange={(e) => {
                    setOn(e.target.value)
                    setOnErr(e.target.value.trim() === "")
                  }}
                  className={`${inputClass} ${onErr ? "border-[#B3261E]" : ""}`}
                />
                {onErr && <p className="text-[#B3261E] text-[13px] mt-1.5">Enter the customer name.</p>}

                <label htmlFor="ophone" className="block font-bold text-[15px] text-gray-900 mt-3 mb-1.5">
                  Customer phone<span className="text-[#B3261E] ml-0.5">*</span>
                </label>
                <input
                  ref={ophoneRef}
                  id="ophone"
                  type="tel"
                  inputMode="tel"
                  placeholder="Enter phone number"
                  value={ophone}
                  onChange={(e) => {
                    setOphone(e.target.value)
                    setOphoneErr(e.target.value.trim() === "")
                  }}
                  className={`${inputClass} ${ophoneErr ? "border-[#B3261E]" : ""}`}
                />
                {ophoneErr && (
                  <p className="text-[#B3261E] text-[13px] mt-1.5">Enter the customer&apos;s phone number.</p>
                )}

                <label htmlFor="oaddr" className="block font-bold text-[15px] text-gray-900 mt-3 mb-1.5">
                  Delivery address<span className="text-[#B3261E] ml-0.5">*</span>
                </label>
                <textarea
                  ref={oaddrRef}
                  id="oaddr"
                  rows={3}
                  placeholder="Enter delivery address"
                  value={oaddr}
                  onChange={(e) => {
                    setOaddr(e.target.value)
                    setOaddrErr(e.target.value.trim() === "")
                  }}
                  className={`${inputClass} min-h-[96px] resize-y ${oaddrErr ? "border-[#B3261E]" : ""}`}
                />
                {oaddrErr && (
                  <p className="text-[#B3261E] text-[13px] mt-1.5">Enter the delivery address.</p>
                )}

                <label htmlFor="onote" className="block font-bold text-[15px] text-gray-900 mt-3 mb-1.5">
                  Notes <span className="font-medium text-gray-500 text-sm">(optional)</span>
                </label>
                <textarea
                  id="onote"
                  rows={3}
                  value={onote}
                  onChange={(e) => setOnote(e.target.value)}
                  className={`${inputClass} min-h-[96px] resize-y`}
                />

                <button type="submit" className={`${primaryBtnClass} mt-3.5 w-full`}>
                  Send order on WhatsApp
                </button>

                {orderWaUrl && (
                  <p className="text-[13px] text-gray-600 mt-3">
                    WhatsApp opens with the order ready to send.
                    <br />
                    <a
                      href={orderWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-700 font-bold underline"
                    >
                      Tap here to open WhatsApp
                    </a>
                  </p>
                )}
              </form>
            </div>
          )}
        </section>
      )}
    </>
  )
}
