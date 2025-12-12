import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { BookOpen, Laptop, Box, Cpu, Database, Calculator, Users, Clock } from "lucide-react";

interface Unit {
  id: string;
  name: string;
  semester: string;
  students: number;
  weeklyHours: number;
  icon: "laptop" | "box" | "cpu" | "database" | "calculator";
  iconColor: string;
  iconBgColor: string;
}

const units: Unit[] = [
  {
    id: "1",
    name: "Programação II",
    semester: "2º Semestre",
    students: 45,
    weeklyHours: 6,
    icon: "laptop",
    iconColor: "#0A7CB6",
    iconBgColor: "#E0F2FE",
  },
  {
    id: "2",
    name: "Estruturas de Dados",
    semester: "2º Semestre",
    students: 38,
    weeklyHours: 6,
    icon: "box",
    iconColor: "#22C55E",
    iconBgColor: "#DCFCE7",
  },
  {
    id: "3",
    name: "Algoritmos Avançados",
    semester: "2º Semestre",
    students: 32,
    weeklyHours: 4,
    icon: "cpu",
    iconColor: "#EF4444",
    iconBgColor: "#FEE2E2",
  },
  {
    id: "4",
    name: "Bases de Dados",
    semester: "2º Semestre",
    students: 42,
    weeklyHours: 6,
    icon: "database",
    iconColor: "#A855F7",
    iconBgColor: "#F3E8FF",
  },
];

const iconMap = {
  laptop: Laptop,
  box: Box,
  cpu: Cpu,
  database: Database,
  calculator: Calculator,
};

export function MyUnits() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="w-5 h-5" style={{ color: 'var(--celestial-blue)' }} />
          As Minhas Unidades Curriculares
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {units.map((unit) => {
          const IconComponent = iconMap[unit.icon];
          return (
            <div
              key={unit.id}
              className="flex items-center gap-3 p-4 rounded-lg border bg-white hover:bg-gray-50 transition-colors cursor-pointer"
            >
              {/* Ícone da UC */}
              <div
                className="flex items-center justify-center w-12 h-12 rounded-lg shrink-0"
                style={{ backgroundColor: unit.iconBgColor }}
              >
                <IconComponent className="w-6 h-6" style={{ color: unit.iconColor }} />
              </div>

              {/* Informações da UC */}
              <div className="flex-1 min-w-0">
                <h4 className="truncate">{unit.name}</h4>
                <p className="text-sm text-gray-600">{unit.semester}</p>
              </div>

              {/* Estatísticas - empilhadas verticalmente */}
              <div className="flex flex-col gap-1.5 items-end shrink-0">
                <div className="flex items-center gap-1.5 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">{unit.students}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{unit.weeklyHours}h/sem</span>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}