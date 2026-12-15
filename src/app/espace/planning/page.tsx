import { ComingSoonPage } from "@/components/platform/coming-soon-page";

export default function PlanningPage() {
  return <ComingSoonPage title="Mon planning" description="Prépare tes séances de travail et répartis tes révisions dans le temps." icon="calendar" items={["Définir tes objectifs de la semaine.", "Planifier des séances par matière.", "Suivre tes séances terminées et tes priorités."]} />;
}
