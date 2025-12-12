import { Card, CardContent } from "../ui/card";
import { BookOpen, TrendingUp, Award, Calendar } from "lucide-react";

const stats = [
  {
    id: 1,
    label: "Unidades Curriculares",
    value: "6",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    label: "Média Atual",
    value: "15.8",
    icon: TrendingUp,
    color: "bg-green-100 text-green-600",
  },
  {
    id: 3,
    label: "Créditos ECTS",
    value: "120/180",
    icon: Award,
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: 4,
    label: "Próximas Entregas",
    value: "5",
    icon: Calendar,
    color: "bg-orange-100 text-orange-600",
  },
];

export function QuickStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.id}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
