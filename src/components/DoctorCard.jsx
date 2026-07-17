import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function DoctorCard({ doctor }) {
  // SVG default avatar representation based on gender/style
  const getAvatarSvg = (name) => {
    // Generate a consistent color based on the doctor name
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash % 360);
    const bgCol = `hsl(${hue}, 45%, 90%)`;
    const textCol = `hsl(${hue}, 60%, 30%)`;

    return (
      <div 
        className="w-[120px] h-[150px] rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: bgCol, color: textCol }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-16 h-16 opacity-80"
        >
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </div>
    );
  };

  const renderAvatar = () => {
    if (doctor.image && doctor.image !== "#") {
      // eslint-disable-next-line @next/next/no-img-element
      const img = <img src={doctor.image} alt={doctor.name} className="w-[120px] h-[150px] object-cover rounded-lg flex-shrink-0 bg-zinc-200" />;
      return img;
    }
    return getAvatarSvg(doctor.name);
  };

  return (
    <Card className="overflow-hidden border border-zinc-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-4 flex gap-4 items-center">
        {/* Doctor Avatar */}
        {renderAvatar()}

        {/* Doctor Details */}
        <div className="flex flex-col gap-2.5 flex-grow">
          <div>
            <h3 className="font-bold text-xl text-zinc-950 dark:text-zinc-50 leading-tight">
              {doctor.name}
            </h3>
          </div>

          <div>
            <span className="inline-block px-3 py-1 text-sm font-medium rounded-full text-rose-600 border border-rose-300 bg-rose-50 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-800">
              {doctor.specialty}
            </span>
          </div>

          <div className="text-base text-zinc-500 dark:text-zinc-400">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">Jadwal:</span>
            <p>{doctor.schedule}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
