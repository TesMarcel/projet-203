import Layout from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { 
  useEnseignants, 
  useClasses, 
  useVoeux, 
  useHistorique,
  useSeances 
} from "@/hooks/use-university-data";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Users, 
  GraduationCap, 
  BookMarked, 
  CalendarDays,
  ArrowUpRight,
  TrendingUp,
  Clock,
  History as HistoryIcon
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function Home() {
  const { data: enseignants } = useEnseignants();
  const { data: classes } = useClasses();
  const { data: voeux } = useVoeux();
  const { data: seances } = useSeances();
  const { data: historique } = useHistorique();

  // Stats calculation
  const totalTeachers = enseignants?.length || 0;
  const totalClasses = classes?.length || 0;
  const pendingVoeux = voeux?.filter((v: any) => v.statut === "EN_ATTENTE").length || 0;
  const todaySeances = seances?.filter((s: any) => s.dateCours === format(new Date(), 'yyyy-MM-dd')).length || 0;

  // Chart data: Seances distribution by Semester
  const chartData = [
    { name: 'Semestre 1', count: seances?.filter((s: any) => s.semestre === 'S1').length || 0 },
    { name: 'Semestre 2', count: seances?.filter((s: any) => s.semestre === 'S2').length || 0 },
  ];

  return (
    <Layout>
      <PageHeader 
        title="Tableau de bord" 
        description="Vue d'ensemble de l'activité académique et de la gestion des cours."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Enseignants" 
          value={totalTeachers} 
          icon={Users} 
          trend="+2 ce mois"
          color="text-blue-600"
          bg="bg-blue-50"
        />
        <StatCard 
          title="Classes actives" 
          value={totalClasses} 
          icon={GraduationCap} 
          trend="Toutes filières"
          color="text-indigo-600"
          bg="bg-indigo-50"
        />
        <StatCard 
          title="Vœux en attente" 
          value={pendingVoeux} 
          icon={BookMarked} 
          trend="Action requise"
          color="text-amber-600"
          bg="bg-amber-50"
          alert={pendingVoeux > 0}
        />
        <StatCard 
          title="Séances aujourd'hui" 
          value={todaySeances} 
          icon={CalendarDays} 
          trend={format(new Date(), 'dd MMMM', { locale: fr })}
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
        <Card className="lg:col-span-2 shadow-sm border-border/60">
          <CardHeader>
            <CardTitle>Répartition des Séances</CardTitle>
            <CardDescription>Nombre de cours programmés par semestre</CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="count" 
                  fill="hsl(var(--primary))" 
                  radius={[6, 6, 0, 0]} 
                  barSize={60}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/60 flex flex-col">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HistoryIcon className="h-5 w-5 text-muted-foreground" />
              Activités Récentes
            </CardTitle>
            <CardDescription>Dernières modifications du système</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto pr-2">
            <div className="space-y-6">
              {historique?.slice(0, 5).map((item: any) => (
                <div key={item.id} className="flex gap-4 items-start">
                  <div className="mt-1 bg-muted rounded-full p-2 shrink-0">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-foreground">{item.description || item.typeAction}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{item.auteur}</span>
                      <span>•</span>
                      <span>
                        {item.dateAction 
                          ? format(new Date(item.dateAction), 'dd MMM HH:mm', { locale: fr })
                          : '-'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {(!historique || historique.length === 0) && (
                <div className="text-center py-8 text-muted-foreground text-sm">
                  Aucune activité récente.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

function StatCard({ title, value, icon: Icon, trend, color, bg, alert }: any) {
  return (
    <Card className="border-border/60 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <h3 className="text-3xl font-bold mt-2 font-display">{value}</h3>
          </div>
          <div className={`${bg} p-3 rounded-xl ${color}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
        <div className="mt-4 flex items-center text-xs font-medium">
          {alert ? (
            <span className="text-amber-600 bg-amber-50 px-2 py-1 rounded flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3" /> {trend}
            </span>
          ) : (
            <span className="text-emerald-600 bg-emerald-50 px-2 py-1 rounded flex items-center gap-1">
              <TrendingUp className="h-3 w-3" /> {trend}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
