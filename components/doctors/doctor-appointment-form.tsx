"use client"

import { AppointmentForm } from "@/components/appointment-form"

interface DoctorData {
  id: string
  name: string
  whatsappNumber: string
  clinicDetails: {
    name: string
    address: string
  }
}

interface DoctorAppointmentFormProps {
  doctor: DoctorData
}

export function DoctorAppointmentForm({ doctor }: DoctorAppointmentFormProps) {
  return (
    <div id="appointment-form" className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Book Appointment with Dr. {doctor.name}
          </h2>
          <p className="text-lg text-gray-600">
            Tell us a little about yourself. Our team will get back to you about your visit.
          </p>
        </div>

        <AppointmentForm doctorName={doctor.name} doctorWhatsapp={doctor.whatsappNumber} />
      </div>
    </div>
  )
}
