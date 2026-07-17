import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AppointmentCard({ appointment, doctor, onCancel }) {
  return (
    <Card className="border border-zinc-150 dark:border-zinc-800 shadow-sm hover:shadow transition-shadow">
      <CardContent className="p-4 flex justify-between items-center gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-bold text-xl text-zinc-950 dark:text-zinc-50">
              {appointment.patientName}
            </span>
            <span className="text-sm px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 font-mono">
              {appointment.timeSlot}
            </span>
          </div>

          <div className="text-base text-zinc-600 dark:text-zinc-400">
            Klinik Gigi &bull; <span className="font-semibold text-zinc-800 dark:text-zinc-200">{doctor ? doctor.name : "Dokter Tidak Diketahui"}</span>
            {doctor && (
              <span className="text-sm text-rose-600 dark:text-rose-400 ml-1.5 font-semibold">
                ({doctor.specialty})
              </span>
            )}
          </div>

          <div className="text-sm text-zinc-400 dark:text-zinc-500">
            Tanggal: <span className="font-semibold text-zinc-600 dark:text-zinc-300">{appointment.date}</span>
          </div>
        </div>

        {onCancel && (
          <Button
            variant="outline"
            onClick={() => onCancel(appointment.id)}
            className="text-rose-600 border-rose-200 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:border-rose-900/50 dark:hover:bg-rose-950/20 text-base px-4 py-2"
          >
            Batalkan
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
