import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Megaphone } from "lucide-react";

const announcements = [
  {
    id: 1,
    teacher: "Prof. João Silva",
    subject: "Programação Web - Projeto Final",
    content: "O projeto final deve ser submetido até às 23:59. Consultem os critérios de avaliação...",
    date: "há 2 horas",
  },
  {
    id: 2,
    teacher: "Prof. Maria Costa",
    subject: "Base de Dados - Aula Prática",
    content: "A aula prática de amanhã será no laboratório B2.01. Tragam os exercícios preparatórios...",
    date: "há 5 horas",
  },
  {
    id: 3,
    teacher: "Prof. Carlos Lima",
    subject: "Algoritmos - Teste Prático",
    content: "Lembrando: teste prático na próxima semana. Revisem os algoritmos de ordenação...",
    date: "ontem",
  },
];

export function RecentAnnouncements() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Megaphone className="h-5 w-5" style={{ color: 'var(--honolulu-blue)' }} />
          <CardTitle>Anúncios Recentes</CardTitle>
        </div>
        <button className="text-sm hover:underline" style={{ color: 'var(--honolulu-blue)' }}>Ver todos</button>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          {announcements.map((announcement) => (
            <button
              key={announcement.id}
              className="relative pl-4 p-4 rounded-lg border-l-4 hover:shadow-md transition-all hover:scale-[1.01] text-left w-full"
              style={{ 
                backgroundColor: '#E8F4F8',
                borderLeftColor: 'var(--honolulu-blue)'
              }}
              onClick={() => console.log(`Navegando para anúncio ${announcement.id}`)}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 style={{ color: 'var(--indigo-dye)' }}>{announcement.subject}</h4>
                <span className="text-xs text-gray-500 whitespace-nowrap">{announcement.date}</span>
              </div>
              <p className="text-sm text-gray-700 mb-2">{announcement.content}</p>
              <p className="text-xs" style={{ color: 'var(--honolulu-blue)' }}>{announcement.teacher}</p>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
