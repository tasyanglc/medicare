"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

// Import Reusable Components
import FormField from "@/components/FormField";
import AppointmentCard from "@/components/AppointmentCard";

// Static Doctor List for Select option
const DOCTORS = [
  { id: "1", name: "drg. Elvis Gunawan, Sp.Perio", specialty: "Periodontist" },
  { id: "2", name: "drg. Julian Setiawan, Sp.PM", specialty: "Oral Medicine" },
  { id: "3", name: "drg. Charlotte Wijaya, Sp.Ort", specialty: "Orthodontist" },
  { id: "4", name: "drg. Abigail Halim, Sp.KG", specialty: "Endodontist" },
  { id: "5", name: "drg. Budi Santoso, Sp.KGA", specialty: "Pedodontist" },
  { id: "6", name: "drg. Dian Pratama, Sp.BM", specialty: "Oral Surgeon" },
  { id: "7", name: "drg. Rian Wijaya, Sp.Pros", specialty: "Prosthodontist" },
  { id: "8", name: "drg. Sarah Amelia", specialty: "General Dentist" }
];

// Initial appointments shown if localStorage is empty
const INITIAL_APPOINTMENTS = [
  { id: "app-1", patientName: "Ahmad Fauzi", doctorId: "3", date: "2026-07-20", timeSlot: "Pagi (09:00 - 12:00)" },
  { id: "app-2", patientName: "Siti Rahma", doctorId: "1", date: "2026-07-21", timeSlot: "Sore (17:00 - 20:00)" }
];

export default function AppointmentPage() {
  const [appointments, setAppointments] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [appointmentSearch, setAppointmentSearch] = useState("");

  // Controlled Form State
  const [bookingForm, setBookingForm] = useState({
    patientName: "",
    doctorId: "",
    date: "",
    timeSlot: ""
  });

  // Load appointments from localStorage only on client-side mount
  useEffect(() => {
    const saved = localStorage.getItem("appointments");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAppointments(JSON.parse(saved));
    } else {
      setAppointments(INITIAL_APPOINTMENTS);
      localStorage.setItem("appointments", JSON.stringify(INITIAL_APPOINTMENTS));
    }
    setIsLoaded(true);
  }, []);

  // Save appointments to localStorage whenever state changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("appointments", JSON.stringify(appointments));
    }
  }, [appointments, isLoaded]);

  // Handle Input Changes
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setBookingForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Submit new booking
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.patientName || !bookingForm.doctorId || !bookingForm.date || !bookingForm.timeSlot) {
      alert("Harap lengkapi semua field formulir!");
      return;
    }

    const newBooking = {
      id: `app-${Date.now()}`,
      patientName: bookingForm.patientName,
      doctorId: bookingForm.doctorId,
      date: bookingForm.date,
      timeSlot: bookingForm.timeSlot
    };

    setAppointments((prev) => [newBooking, ...prev]);

    // Reset form
    setBookingForm({
      patientName: "",
      doctorId: "",
      date: "",
      timeSlot: ""
    });

    alert("Booking berhasil didaftarkan!");
  };

  // Cancel booking
  const handleCancelAppointment = (id) => {
    if (confirm("Apakah Anda yakin ingin membatalkan janji temu ini?")) {
      setAppointments((prev) => prev.filter((app) => app.id !== id));
    }
  };

  // Filtered appointments list
  const filteredAppointments = appointments.filter((app) =>
    app.patientName.toLowerCase().includes(appointmentSearch.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-8">
      {/* Form Pendaftaran Booking */}
      <div className="md:col-span-5 flex flex-col gap-4">
        <Card className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <CardHeader className="p-5 pb-3">
            <CardTitle className="text-xl font-bold">Buat Janji Temu</CardTitle>
            <CardDescription className="text-base">
              Pilih dokter gigi spesialis pilihan Anda dan atur jadwal janji temu Anda.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-5 pt-0">
            <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
              
              {/* Input Nama Pasien */}
              <FormField label="Nama Lengkap Pasien" id="patientName">
                <Input
                  type="text"
                  id="patientName"
                  name="patientName"
                  value={bookingForm.patientName}
                  onChange={handleFormChange}
                  placeholder="Contoh: Ahmad Fauzi"
                  className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 h-11 text-base"
                  required
                />
              </FormField>

              {/* Select Dokter */}
              <FormField label="Pilih Dokter Spesialis" id="doctorId">
                <select
                  id="doctorId"
                  name="doctorId"
                  value={bookingForm.doctorId}
                  onChange={handleFormChange}
                  className="w-full h-11 rounded-md border border-zinc-200 bg-white px-3 py-2 text-base shadow-sm transition-colors focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                  required
                >
                  <option value="">-- Silakan Pilih Dokter --</option>
                  {DOCTORS.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} - {doc.specialty}
                    </option>
                  ))}
                </select>
              </FormField>

              {/* Input Tanggal */}
              <FormField label="Tanggal Janji Temu" id="date">
                <Input
                  type="date"
                  id="date"
                  name="date"
                  value={bookingForm.date}
                  onChange={handleFormChange}
                  className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 h-11 text-base"
                  required
                />
              </FormField>

              {/* Select Sesi Waktu */}
              <FormField label="Sesi Waktu Kunjungan" id="timeSlot">
                <select
                  id="timeSlot"
                  name="timeSlot"
                  value={bookingForm.timeSlot}
                  onChange={handleFormChange}
                  className="w-full h-11 rounded-md border border-zinc-200 bg-white px-3 py-2 text-base shadow-sm transition-colors focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
                  required
                >
                  <option value="">-- Pilih Sesi --</option>
                  <option value="Pagi (09:00 - 12:00)">Pagi (09:00 - 12:00)</option>
                  <option value="Siang (13:00 - 16:00)">Siang (13:00 - 16:00)</option>
                  <option value="Sore (17:00 - 20:00)">Sore (17:00 - 20:00)</option>
                </select>
              </FormField>

              <Button type="submit" className="w-full bg-rose-600 hover:bg-rose-700 text-white rounded-lg h-11 text-base mt-2 cursor-pointer">
                Daftarkan Jadwal
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* List Jadwal Terdaftar */}
      <div className="md:col-span-7 flex flex-col gap-4">
        <div>
          <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50">Daftar Jadwal Booking</h3>
          <p className="text-base text-zinc-500">Gunakan kotak pencarian untuk mencari jadwal Anda.</p>
        </div>

        {/* Search Appointments Bar */}
        <div className="relative">
          <Input
            type="text"
            placeholder="Cari berdasarkan nama pasien..."
            value={appointmentSearch}
            onChange={(e) => setAppointmentSearch(e.target.value)}
            className="w-full h-11 text-base bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
          />
        </div>

        {/* Mapped List of Bookings */}
        {!isLoaded ? (
          <div className="text-zinc-500 py-10 text-center">Loading janji temu...</div>
        ) : filteredAppointments.length === 0 ? (
          <div className="text-zinc-500 py-10 text-center border border-dashed rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-800 text-lg">
            Tidak ada janji temu terdaftar yang cocok dengan nama pasien tersebut.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredAppointments.map((app) => {
              const doc = DOCTORS.find((d) => d.id === app.doctorId);
              return (
                <AppointmentCard
                  key={app.id}
                  appointment={app}
                  doctor={doc}
                  onCancel={handleCancelAppointment}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
