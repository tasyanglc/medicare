"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DoctorCard from "@/components/DoctorCard";

const INITIAL_DOCTORS = [
  { id: "1", name: "drg. Elvis Gunawan, Sp.Perio", specialty: "Periodontist", schedule: "Setiap Hari", image: "#" },
  { id: "2", name: "drg. Julian Setiawan, Sp.PM", specialty: "Oral Medicine", schedule: "Senin, Rabu, Sabtu", image: "#" },
  { id: "3", name: "drg. Charlotte Wijaya, Sp.Ort", specialty: "Orthodontist", schedule: "Senin, Rabu, Sabtu", image: "#" },
  { id: "4", name: "drg. Abigail Halim, Sp.KG", specialty: "Endodontist", schedule: "Senin, Rabu, Sabtu", image: "#" },
  { id: "5", name: "drg. Budi Santoso, Sp.KGA", specialty: "Pedodontist", schedule: "Selasa, Kamis, Jumat", image: "#" },
  { id: "6", name: "drg. Dian Pratama, Sp.BM", specialty: "Oral Surgeon", schedule: "Senin, Kamis", image: "#" },
  { id: "7", name: "drg. Rian Wijaya, Sp.Pros", specialty: "Prosthodontist", schedule: "Selasa, Sabtu", image: "#" },
  { id: "8", name: "drg. Sarah Amelia", specialty: "General Dentist", schedule: "Setiap Hari", image: "#" }
];

export default function DoctorsPage() {
  const [doctors] = useState(INITIAL_DOCTORS);
  const [doctorSearch, setDoctorSearch] = useState("");
  const [doctorCategory, setDoctorCategory] = useState("All");

  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(doctorSearch.toLowerCase());
    const matchesCategory = doctorCategory === "All" || doc.specialty === doctorCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          Medical Doctors
        </h2>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex gap-3 flex-wrap items-center">
        <div className="flex-1 min-w-[240px]">
          <Input
            type="text"
            placeholder="Search doctor name..."
            value={doctorSearch}
            onChange={(e) => setDoctorSearch(e.target.value)}
            className="w-full h-11 text-base bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
          />
        </div>

        <div className="w-[200px]">
          <select
            value={doctorCategory}
            onChange={(e) => setDoctorCategory(e.target.value)}
            className="w-full h-11 rounded-md border border-zinc-200 bg-white px-3 py-2 text-base shadow-sm transition-colors focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50"
          >
            <option value="All">All Specialties</option>
            <option value="Periodontist">Periodontist</option>
            <option value="Oral Medicine">Oral Medicine</option>
            <option value="Orthodontist">Orthodontist</option>
            <option value="Endodontist">Endodontist</option>
            <option value="Pedodontist">Pedodontist</option>
            <option value="Oral Surgeon">Oral Surgeon</option>
            <option value="Prosthodontist">Prosthodontist</option>
            <option value="General Dentist">General Dentist</option>
          </select>
        </div>

        <Button className="bg-rose-600 hover:bg-rose-700 text-white p-2.5 h-11 w-11 flex items-center justify-center rounded-md">
          {/* Search Magnifying Glass Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </Button>
      </div>

      {/* Doctors Cards Mapping */}
      {filteredDoctors.length === 0 ? (
        <div className="text-zinc-500 py-12 text-center border border-dashed rounded-lg bg-white dark:bg-zinc-900 dark:border-zinc-800 text-lg">
          Dokter tidak ditemukan untuk kata kunci atau kategori tersebut.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filteredDoctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
