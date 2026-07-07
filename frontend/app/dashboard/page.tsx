import DashboardLayout from "@/components/layout/DashboardLayout";
import HeroSection from "@/components/dashboard/HeroSection";
import StatsGrid from "@/components/dashboard/stats/StatsGrid";
import RecommendationsPanel from "@/components/dashboard/recommendations/RecommendationsPanel";
import MapCard from "@/components/dashboard/map/MapCard";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <HeroSection />

        <StatsGrid />

        <div className="grid gap-8 xl:grid-cols-5">
          <div className="xl:col-span-3">
            <RecommendationsPanel />
          </div>

          <div className="xl:col-span-2">
            <MapCard />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}