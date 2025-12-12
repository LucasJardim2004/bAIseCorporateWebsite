import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Calendar, ChevronLeft, ChevronRight, User, Users, FileText, Clock, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Separator } from "../ui/separator";

const weekDays = [
  { day: "Seg", date: "28" },
  { day: "Ter", date: "29" },
  { day: "Qua", date: "30" },
  { day: "Qui", date: "31" },
  { day: "Sex", date: "1" },
  { day: "Sáb", date: "2" },
  { day: "Dom", date: "3" },
];

const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];

// Helper para converter horas em minutos desde meia-noite
const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

interface Event {
  id: number;
  title: string;
  room: string;
  day: number;
  startTime: string;
  endTime: string;
  color: string;
  professor?: string;
  organizers?: string;
  participants?: number;
  description?: string;
}

const events: Event[] = [
  {
    id: 1,
    title: "Programação Web",
    room: "A301",
    day: 0, // Segunda
    startTime: "09:30",
    endTime: "11:00",
    color: "bg-blue-200 text-blue-900 border-blue-400",
    professor: "Prof. João Silva",
    participants: 45,
    description: "Aula teórica sobre React e TypeScript. Vamos abordar conceitos de hooks e gestão de estado.",
  },
  {
    id: 2,
    title: "Base de Dados",
    room: "B204",
    day: 1, // Terça
    startTime: "08:00",
    endTime: "09:30",
    color: "bg-teal-200 text-teal-900 border-teal-400",
    professor: "Prof. Maria Santos",
    participants: 38,
    description: "Aula prática sobre normalização de bases de dados e queries SQL avançadas.",
  },
  {
    id: 3,
    title: "Avaliação BD",
    room: "Anfiteatro 1",
    day: 2, // Quarta
    startTime: "09:30",
    endTime: "12:00",
    color: "bg-red-200 text-red-900 border-red-400",
    professor: "Prof. Maria Santos",
    participants: 120,
    description: "Teste de avaliação sobre os conteúdos lecionados no primeiro semestre. Trazer material de escrita.",
  },
  {
    id: 4,
    title: "Sessão Prática",
    room: "Lab. Inf. 2",
    day: 2, // Quarta
    startTime: "14:00",
    endTime: "15:30",
    color: "bg-cyan-200 text-cyan-900 border-cyan-400",
    professor: "Prof. Carlos Ferreira",
    participants: 25,
    description: "Laboratório prático de desenvolvimento web. Implementação de um sistema de autenticação.",
  },
  {
    id: 5,
    title: "Feira Estágios",
    room: "Salão Nobre",
    day: 3, // Quinta
    startTime: "14:00",
    endTime: "17:00",
    color: "bg-green-200 text-green-900 border-green-400",
    organizers: "Núcleo de Estudantes de Informática",
    participants: 200,
    description: "Feira anual de estágios com empresas parceiras. Oportunidade de networking e conhecer ofertas de estágio.",
  },
  {
    id: 6,
    title: "Aula Prática",
    room: "A105",
    day: 4, // Sexta
    startTime: "15:30",
    endTime: "17:00",
    color: "bg-blue-200 text-blue-900 border-blue-400",
    professor: "Prof. Ana Rodrigues",
    participants: 30,
    description: "Sessão prática de algoritmos e estruturas de dados. Implementação de árvores binárias.",
  },
  {
    id: 7,
    title: "Ensaio Tuna",
    room: "Auditório",
    day: 5, // Sábado
    startTime: "20:00",
    endTime: "22:00",
    color: "bg-purple-200 text-purple-900 border-purple-400",
    organizers: "Tuna Académica",
    participants: 35,
    description: "Ensaio semanal da Tuna. Preparação para o concerto de fim de ano.",
  },
];

export function WeeklyCalendar() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  // Agrupar eventos por dia para visualização mobile
  const eventsByDay = weekDays.map((day, dayIndex) => ({
    ...day,
    dayIndex,
    events: events.filter(event => event.day === dayIndex).sort((a, b) => 
      timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
    )
  })).filter(day => day.events.length > 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5" style={{ color: 'var(--honolulu-blue)' }} />
          <CardTitle>Calendário Semanal</CardTitle>
        </div>
        <div className="flex items-center gap-2">
          <button className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-sm border border-gray-300 rounded-md hover:bg-gray-100 transition-colors">
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden md:inline">Anterior</span>
          </button>
          <button className="sm:hidden p-1.5 border border-gray-300 rounded-md hover:bg-gray-100 transition-colors">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button 
            className="hidden sm:flex items-center gap-1 px-3 py-1.5 text-sm text-white rounded-md transition-colors"
            style={{ backgroundColor: 'var(--honolulu-blue)' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--indigo-dye)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--honolulu-blue)'}
          >
            <span className="hidden md:inline">Próximo</span>
            <ChevronRight className="h-4 w-4" />
          </button>
          <button 
            className="sm:hidden p-1.5 text-white rounded-md transition-colors"
            style={{ backgroundColor: 'var(--honolulu-blue)' }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--indigo-dye)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--honolulu-blue)'}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Visualização Desktop - Grade */}
        <div className="hidden lg:block overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header com dias da semana */}
            <div className="grid grid-cols-8 gap-2 mb-4">
              <div className="text-sm text-gray-600">Hora</div>
              {weekDays.map((day, index) => (
                <div key={index} className="text-center">
                  <p className="text-sm text-gray-600">{day.day}</p>
                  <p className="text-sm">{day.date}</p>
                </div>
              ))}
            </div>

            {/* Grade de horários */}
            <div className="relative bg-white rounded-lg border overflow-hidden">
              <div className="grid grid-cols-8">
                {/* Coluna de horas */}
                <div className="flex flex-col border-r">
                  {timeSlots.map((time, index) => (
                    <div 
                      key={index} 
                      className="h-16 flex items-start px-3 pt-1 text-sm text-gray-600 border-b"
                    >
                      {time}
                    </div>
                  ))}
                </div>

                {/* Colunas de dias */}
                {weekDays.map((_, dayIndex) => (
                  <div key={dayIndex} className="flex flex-col relative border-r last:border-r-0">
                    {/* Linhas de grade */}
                    {timeSlots.map((time, slotIndex) => (
                      <div key={slotIndex} className="h-16 relative border-b">
                        {/* Linha secundária aos 30 minutos */}
                        <div className="absolute top-1/2 left-0 right-0 border-t border-gray-100" />
                      </div>
                    ))}
                    
                    {/* Eventos */}
                    {events
                      .filter((event) => event.day === dayIndex)
                      .map((event) => {
                        // Calcula posição baseada em minutos desde 08:00
                        const baseTime = timeToMinutes("08:00");
                        const startMinutes = timeToMinutes(event.startTime);
                        const endMinutes = timeToMinutes(event.endTime);
                        const duration = endMinutes - startMinutes;
                        
                        // Cada hora = 64px
                        const pixelsPerMinute = 64 / 60;
                        const topPosition = (startMinutes - baseTime) * pixelsPerMinute;
                        const height = duration * pixelsPerMinute - 4;
                        
                        return (
                          <button
                            key={event.id}
                            onClick={() => setSelectedEvent(event)}
                            className={`absolute left-1 right-1 p-2 rounded border-l-4 ${event.color} z-10 shadow-sm flex flex-col justify-between hover:opacity-90 transition-opacity cursor-pointer text-left`}
                            style={{
                              top: `${topPosition}px`,
                              height: `${height}px`,
                            }}
                          >
                            <div>
                              <p className="leading-tight font-semibold text-[11px]">{event.title}</p>
                              <p className="text-xs text-gray-600 mt-0.5 text-[11px]">{event.room}</p>
                            </div>
                            <p className="text-xs mt-1 opacity-80 text-[11px]">{event.startTime} - {event.endTime}</p>
                          </button>
                        );
                      })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Visualização Mobile - Lista */}
        <div className="lg:hidden space-y-4">
          {eventsByDay.map((day) => (
            <div key={day.dayIndex} className="space-y-2">
              <div className="flex items-center gap-2 px-1">
                <div className="flex flex-col">
                  <span className="text-sm text-gray-600">{day.day}</span>
                  <span className="font-semibold">{day.date}</span>
                </div>
                <div className="flex-1 h-px bg-gray-200 ml-2" />
              </div>
              <div className="space-y-2">
                {day.events.map((event) => (
                  <button
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className={`w-full p-3 rounded-lg border-l-4 ${event.color} shadow-sm hover:opacity-90 transition-opacity text-left`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-semibold">{event.title}</p>
                      <span className="text-sm whitespace-nowrap ml-2">
                        {event.startTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="h-3 w-3" />
                      <span>{event.room}</span>
                      <span className="ml-auto">{event.startTime} - {event.endTime}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
          {eventsByDay.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Não há eventos esta semana
            </div>
          )}
        </div>
      </CardContent>

      {/* Modal de Detalhes do Evento */}
      <Dialog open={selectedEvent !== null} onOpenChange={(open) => !open && setSelectedEvent(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedEvent?.title}</DialogTitle>
            <DialogDescription className="flex items-center gap-2 mt-2">
              <Clock className="h-4 w-4" />
              {selectedEvent?.startTime} - {selectedEvent?.endTime}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* Localização */}
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 mt-0.5" style={{ color: 'var(--honolulu-blue)' }} />
              <div>
                <p className="text-sm text-gray-600">Localização</p>
                <p>{selectedEvent?.room}</p>
              </div>
            </div>

            <Separator />

            {/* Professor ou Organizadores */}
            {(selectedEvent?.professor || selectedEvent?.organizers) && (
              <>
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 mt-0.5" style={{ color: 'var(--honolulu-blue)' }} />
                  <div>
                    <p className="text-sm text-gray-600">
                      {selectedEvent?.professor ? "Professor" : "Organizadores"}
                    </p>
                    <p>{selectedEvent?.professor || selectedEvent?.organizers}</p>
                  </div>
                </div>
                <Separator />
              </>
            )}

            {/* Participantes */}
            {selectedEvent?.participants && (
              <>
                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 mt-0.5" style={{ color: 'var(--honolulu-blue)' }} />
                  <div>
                    <p className="text-sm text-gray-600">Participantes</p>
                    <p>{selectedEvent?.participants} pessoas</p>
                  </div>
                </div>
                <Separator />
              </>
            )}

            {/* Descrição */}
            {selectedEvent?.description && (
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 mt-0.5" style={{ color: 'var(--honolulu-blue)' }} />
                <div>
                  <p className="text-sm text-gray-600">Descrição</p>
                  <p className="text-gray-800 leading-relaxed">{selectedEvent?.description}</p>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
