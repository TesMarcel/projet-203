import Layout from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { useSeances, useClasses, useEnseignants } from "@/hooks/use-university-data";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin, User, BookOpen } from "lucide-react";
import { format, startOfWeek, addDays, getISODay } from "date-fns";
import { fr } from "date-fns/locale";

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
const HOURS = Array.from({ length: 11 }, (_, i) => i + 8); // 8h to 18h

export default function Timetable() {
  const [selectedClass, setSelectedClass] = useState<string>("all");
  const [selectedSemestre, setSelectedSemestre] = useState<string>("S1");

  const { data: classes } = useClasses();
  const { data: seances } = useSeances({ 
    idClasse: selectedClass !== "all" ? selectedClass : undefined,
    semestre: selectedSemestre 
  });

  // Helper to place items on grid
  const getSeanceStyle = (seance: any) => {
    // Assuming creneau has heureDebut like "08:00:00"
    const startHour = parseInt(seance.creneau.heureDebut.split(':')[0]);
    const endHour = parseInt(seance.creneau.heureFin.split(':')[0]);
    
    // Map day name to column index (1-6)
    const dayIndex = DAYS.indexOf(seance.creneau.jour);
    if (dayIndex === -1) return null;

    return {
      gridColumnStart: dayIndex + 2, // +2 because first col is hours
      gridRowStart: (startHour - 8) * 2 + 2, // 2 rows per hour, +2 header offset
      gridRowEnd: (endHour - 8) * 2 + 2,
    };
  };

  return (
    <Layout>
      <PageHeader 
        title="Emploi du temps" 
        description="Visualisez et gérez les plannings hebdomadaires."
      >
        <div className="flex gap-2">
          <Select value={selectedSemestre} onValueChange={setSelectedSemestre}>
            <SelectTrigger className="w-[140px] bg-white">
              <SelectValue placeholder="Semestre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="S1">Semestre 1</SelectItem>
              <SelectItem value="S2">Semestre 2</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-[200px] bg-white">
              <SelectValue placeholder="Toutes les classes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les classes</SelectItem>
              {classes?.map((c) => (
                <SelectItem key={c.id} value={String(c.id)}>
                  {c.nom}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </PageHeader>

      <div className="bg-white rounded-xl shadow-sm border border-border overflow-x-auto">
        <div className="min-w-[800px] p-6">
          <div className="grid grid-cols-[60px_repeat(6,1fr)] gap-2">
            {/* Header Row */}
            <div className="font-medium text-xs text-muted-foreground p-2 text-center">Heure</div>
            {DAYS.map((day) => (
              <div key={day} className="font-display font-bold text-center p-2 bg-secondary/50 rounded-lg text-primary">
                {day}
              </div>
            ))}

            {/* Time Grid */}
            {HOURS.map((hour) => (
              <>
                <div key={`time-${hour}`} className="text-xs text-muted-foreground text-center -mt-2.5">
                  {hour}h00
                </div>
                {DAYS.map((day) => (
                  <div 
                    key={`${day}-${hour}`} 
                    className="h-20 border-t border-dashed border-border/50 relative group hover:bg-muted/30 transition-colors"
                  />
                ))}
              </>
            ))}

            {/* Event Overlays */}
            {seances?.map((seance: any) => {
              const style = getSeanceStyle(seance);
              if (!style) return null;

              return (
                <div
                  key={seance.id}
                  style={style}
                  className="z-10 m-1 p-2 rounded-lg bg-blue-100/90 border-l-4 border-primary shadow-sm hover:shadow-md hover:scale-[1.02] transition-all cursor-pointer overflow-hidden flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-xs text-blue-900">{seance.ue.code}</span>
                    <span className="bg-white/50 px-1.5 rounded text-[10px] font-mono text-blue-800">
                      {seance.salle.nom}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-blue-800 leading-tight line-clamp-2">
                    {seance.ue.nom}
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-blue-700">
                    <User className="h-3 w-3" />
                    <span className="truncate">{seance.ue.enseignant?.nom || "Non assigné"}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
}
