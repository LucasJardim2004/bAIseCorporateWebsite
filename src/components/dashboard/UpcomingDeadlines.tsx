import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Clock, Circle, FileText, FlaskConical, ClipboardList } from "lucide-react";

const deadlines = [
  {
    id: 1,
    title: "Relatório de Estágio",
    subject: "Gestão de Projetos",
    dueDate: "Amanhã",
    dueTime: "23:59",
    color: "red",
    type: "projeto",
  },
  {
    id: 2,
    title: "Quiz Online",
    subject: "Base de Dados",
    dueDate: "3 dias",
    dueTime: "14:55",
    color: "yellow",
    type: "quiz",
  },
  {
    id: 3,
    title: "Projeto Final",
    subject: "Programação Web",
    dueDate: "1 semana",
    dueTime: "23:59",
    color: "green",
    type: "projeto",
  },
];

const typeIcons = {
  teste: FlaskConical,
  projeto: FileText,
  quiz: ClipboardList,
};

const iconBackgroundColors: Record<string, string> = {
  red: "bg-red-100",
  yellow: "bg-yellow-100",
  green: "bg-green-100",
};

const iconColors: Record<string, string> = {
  red: "text-red-600",
  yellow: "text-yellow-600",
  green: "text-green-600",
};

const textColors: Record<string, string> = {
  red: "text-red-700",
  yellow: "text-yellow-700",
  green: "text-green-700",
};

export function UpcomingDeadlines() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-red-600" />
          <CardTitle>Próximas Entregas</CardTitle>
        </div>
        <button className="text-sm hover:underline" style={{ color: 'var(--honolulu-blue)' }}>Ver todas</button>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-3">
          {deadlines.map((deadline) => {
            const Icon = typeIcons[deadline.type as keyof typeof typeIcons];
            return (
              <button
                key={deadline.id}
                className="flex items-center gap-4 p-3 rounded-lg border bg-white hover:shadow-md transition-all hover:scale-[1.01] text-left w-full"
                onClick={() => console.log(`Navegando para entrega ${deadline.id}`)}
              >
                {/* Ícone à esquerda */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg ${iconBackgroundColors[deadline.color]} flex items-center justify-center`}>
                  <Icon className={`h-5 w-5 ${iconColors[deadline.color]}`} />
                </div>
                
                {/* Conteúdo */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-gray-900 truncate">{deadline.title}</h4>
                  <p className="text-sm text-gray-600">{deadline.subject}</p>
                </div>
                
                {/* Data e hora à direita */}
                <div className="flex-shrink-0 text-right">
                  <Badge variant="secondary" className={`${textColors[deadline.color]} text-xs`}>
                    {deadline.dueDate}
                  </Badge>
                  <p className="text-xs text-gray-500 mt-1">{deadline.dueTime}</p>
                </div>
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
