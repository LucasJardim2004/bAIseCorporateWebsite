import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Calendar } from "../ui/calendar";
import { useState } from "react";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";

const events = [
  {
    id: 1,
    date: new Date(2025, 9, 17),
    type: "Aula",
    title: "Programação II - Aula Teórica",
    time: "10:00 - 12:00",
    location: "Sala A301",
  },
  {
    id: 2,
    date: new Date(2025, 9, 17),
    type: "Aula",
    title: "Matemática I - Aula Prática",
    time: "14:00 - 16:00",
    location: "Sala B102",
  },
  {
    id: 3,
    date: new Date(2025, 9, 18),
    type: "Evento",
    title: "Aula de Dúvidas - Matemática I",
    time: "14:00 - 15:00",
    location: "Sala B204",
  },
  {
    id: 4,
    date: new Date(2025, 9, 20),
    type: "Avaliação",
    title: "Teste Teórico - Matemática I",
    time: "10:00 - 12:00",
    location: "Sala C501",
  },
  {
    id: 5,
    date: new Date(2025, 9, 25),
    type: "Avaliação",
    title: "Teste Prático - Bases de Dados",
    time: "14:00 - 16:00",
    location: "Lab. Informática 2",
  },
];

const typeColors: Record<string, string> = {
  Aula: "bg-blue-100 text-blue-700",
  Evento: "bg-green-100 text-green-700",
  Avaliação: "bg-red-100 text-red-700",
};

export function CalendarWidget() {
  const [date, setDate] = useState<Date | undefined>(new Date(2025, 9, 16));
  
  // Filtra eventos para a data selecionada
  const selectedDateEvents = events.filter(
    (event) =>
      date &&
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
  );

  // Datas com eventos
  const eventDates = events.map((event) => event.date);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Calendário Académico</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
            modifiers={{
              hasEvent: eventDates,
            }}
            modifiersClassNames={{
              hasEvent: "bg-blue-100 font-bold",
            }}
          />
          
          {date && (
            <div>
              <h3 className="mb-3">
                Eventos - {date.toLocaleDateString("pt-PT", { 
                  day: "numeric",
                  month: "long",
                  year: "numeric"
                })}
              </h3>
              {selectedDateEvents.length > 0 ? (
                <ScrollArea className="h-[200px]">
                  <div className="flex flex-col gap-2">
                    {selectedDateEvents.map((event) => (
                      <div
                        key={event.id}
                        className="p-3 rounded-lg border hover:bg-gray-50 transition-colors"
                      >
                        <Badge className={typeColors[event.type]} variant="secondary">
                          {event.type}
                        </Badge>
                        <h4 className="text-sm mt-2">{event.title}</h4>
                        <p className="text-xs text-gray-600 mt-1">{event.time}</p>
                        <p className="text-xs text-gray-600">{event.location}</p>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              ) : (
                <p className="text-sm text-gray-500">Sem eventos agendados para este dia</p>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
