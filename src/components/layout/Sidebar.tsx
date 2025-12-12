import {
  BookOpen,
  Calendar,
  FileText,
  Home,
  Mail,
  Settings,
  ClipboardList,
  Building,
  Clock,
  HelpCircle,
  User,
  Megaphone,
  GraduationCap,
  Newspaper,
  TrendingUp,
  FileEdit,
  UserPlus,
  BotMessageSquare,
} from "lucide-react";
import { cn } from "../ui/utils";

interface SidebarProps {
  activeSection?: string;
  isOpen: boolean;
}

interface MenuItem {
  icon: any;
  label: string;
  id: string;
}

interface MenuSection {
  title?: string;
  items: MenuItem[];
}

const menuSections: MenuSection[] = [
  {
    items: [
      { icon: Home, label: "Dashboard", id: "dashboard" },
    ],
  },
  {
    title: "ENSINO",
    items: [
      { icon: BookOpen, label: "Unidades Curriculares", id: "ucs" },
      { icon: Megaphone, label: "Anúncios", id: "anuncios" },
      { icon: FileText, label: "Avaliações", id: "avaliacoes" },
    ],
  },
  {
    title: "ACADÉMICO",
    items: [
      { icon: Calendar, label: "Calendário", id: "calendario" },
      { icon: GraduationCap, label: "Curso", id: "curso" },
      { icon: TrendingUp, label: "Percurso Académico", id: "percurso" },
      { icon: ClipboardList, label: "Matrícula", id: "matricula" },
      { icon: FileEdit, label: "Trabalhos", id: "trabalhos" },
    ],
  },
  {
    title: "SERVIÇOS",
    items: [
      { icon: UserPlus, label: "Candidaturas", id: "candidaturas" },
      { icon: FileText, label: "Requerimentos", id: "requerimentos" },
      { icon: Building, label: "Serviços Auxiliares", id: "servicos" },
      { icon: Clock, label: "Reservas", id: "reservas" },
      { icon: HelpCircle, label: "Inquéritos", id: "inqueritos" },
      { icon: BotMessageSquare, label: "Assistente Virtual", id: "assistente" },
    ],
  },
  {
    title: "COMUNICAÇÃO",
    items: [
      { icon: Mail, label: "Mensagens", id: "mensagens" },
      { icon: Newspaper, label: "Notícias", id: "noticias" },
    ],
  },
  {
    title: "PESSOAL",
    items: [
      { icon: User, label: "Perfil", id: "perfil" },
      { icon: Settings, label: "Definições", id: "definicoes" },
    ],
  },
];

export function Sidebar({ activeSection = "dashboard", isOpen }: SidebarProps) {
  return (
    <aside 
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 border-r bg-white overflow-y-auto transition-transform duration-300 z-40",
        !isOpen && "-translate-x-full"
      )}
    >
      <nav className="flex flex-col gap-1 p-4">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className={cn(sectionIndex > 0 && "mt-4")}>
            {section.title && (
              <div className="px-3 mb-2">
                <span className="text-xs text-gray-500 tracking-wider">
                  {section.title}
                </span>
              </div>
            )}
            <div className="flex flex-col gap-1">
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                
                return (
                  <button
                    key={item.id}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                      isActive
                        ? "text-white"
                        : "text-gray-700 hover:bg-gray-100"
                    )}
                    style={isActive ? { backgroundColor: 'var(--honolulu-blue)' } : undefined}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
