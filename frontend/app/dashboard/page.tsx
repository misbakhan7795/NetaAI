import DashboardLayout from "@/components/layout/DashboardLayout";
import HeroSection from "@/components/dashboard/HeroSection";
import StatsGrid from "@/components/dashboard/stats/StatsGrid";
import RecommendationsPanel from "@/components/dashboard/recommendations/RecommendationsPanel";
import MapCard from "@/components/dashboard/map/MapCard";
import CitizenFeed from "@/components/dashboard/feed/CitizenFeed";
import CommandCenter from "@/components/dashboard/assistant/CommandCenter";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">

        <HeroSection />

        <StatsGrid />

        {/* AI + Map */}
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <CommandCenter />
          </div>

          <div className="xl:col-span-5">
            <MapCard />
          </div>
        </div>

        {/* Feed + Recommendations */}
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
          <div className="xl:col-span-7">
            <CitizenFeed />
          </div>

          <div className="xl:col-span-5">
            <RecommendationsPanel />
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
}