import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Newspaper } from "lucide-react";

const schoolAnnouncements = [
  {
    id: 1,
    title: "Abertura de Candidaturas a Bolsas de Estudo 2024",
    date: "Há 1 dia",
  },
  {
    id: 2,
    title: "Candidaturas abertas até 31 de Outubro",
    date: "Há 2 dias",
  },
  {
    id: 3,
    title: "Semana da Ciência e Tecnologia 2024",
    date: "Há 3 dias",
  },
  {
    id: 4,
    title: "A eleição será às 15:00h e visa a participação com palestras",
    date: "Há 4 dias",
  },
  {
    id: 5,
    title: "Nova Biblioteca Digital",
    date: "Há 5 dias",
  },
  {
    id: 6,
    title: "Protocolos com Empresas",
    date: "Há 1 semana",
  },
];

export function SchoolNews() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Newspaper className="h-5 w-5" style={{ color: 'var(--honolulu-blue)' }} />
          <CardTitle>Notícias da Escola</CardTitle>
        </div>
        <button className="text-sm hover:underline" style={{ color: 'var(--honolulu-blue)' }}>Ver todas</button>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {schoolAnnouncements.map((announcement) => (
            <button
              key={announcement.id}
              className="p-3 hover:bg-gray-50 rounded-lg transition-colors text-left border-b last:border-b-0"
              onClick={() => console.log(`Navegando para notícia ${announcement.id}`)}
            >
              <h3 className="text-sm mb-1 leading-tight" style={{ color: 'var(--indigo-dye)' }}>{announcement.title}</h3>
              <span className="text-xs text-gray-500">{announcement.date}</span>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
