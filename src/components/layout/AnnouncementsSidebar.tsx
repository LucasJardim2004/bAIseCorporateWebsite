import { ScrollArea } from "../ui/scroll-area";
import { Newspaper } from "lucide-react";

const schoolAnnouncements = [
  {
    id: 1,
    title: "Abertura de Candidaturas a Bolsas de Estudo 2024",
    date: "Há 1 dia",
  },
  {
    id: 2,
    title: "Candidaturas abertas até 31 de Requerimento",
    date: "Há 2 dias",
  },
  {
    id: 3,
    title: "Semana da Ciência e Tecnologia 2024",
    date: "Há 3 dias",
  },
  {
    id: 4,
    title: "A eleição será às 15:00 h e visa a participação com palestras",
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

export function AnnouncementsSidebar() {
  return (
    <aside className="fixed right-0 top-16 h-[calc(100vh-4rem)] w-72 border-l bg-white">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Newspaper className="h-5 w-5 text-blue-600" />
          <h2 className="text-lg">Notícias da Escola</h2>
        </div>
        <ScrollArea className="h-[calc(100vh-8rem)]">
          <div className="flex flex-col gap-3">
            {schoolAnnouncements.map((announcement) => (
              <div
                key={announcement.id}
                className="p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer border-b"
              >
                <h3 className="text-sm text-blue-700 mb-1 leading-tight">{announcement.title}</h3>
                <span className="text-xs text-gray-500">{announcement.date}</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
