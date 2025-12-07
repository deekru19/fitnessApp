import { Footprints, Users, Trophy } from "lucide-react";

interface HeroSectionProps {
  totalStepsToday: number;
  totalParticipants: number;
  daysRemaining?: number;
}

export default function HeroSection({ totalStepsToday, totalParticipants, daysRemaining }: HeroSectionProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toLocaleString();
  };

  return (
    <section className="py-12 md:py-16 px-4 md:px-8" data-testid="hero-section">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-4" data-testid="text-hero-title">
          Company Step Challenge
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Walk more, compete with colleagues, and stay healthy together. Connect your Google Fit account to automatically track your daily steps and climb the leaderboard.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-card rounded-xl p-6 border border-card-border">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mx-auto mb-3">
              <Footprints className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl font-bold mb-1" data-testid="text-total-steps">
              {formatNumber(totalStepsToday)}
            </div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">
              Steps Today
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 border border-card-border">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-chart-2/10 text-chart-2 mx-auto mb-3">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-3xl md:text-4xl font-bold mb-1" data-testid="text-participants">
              {totalParticipants}
            </div>
            <div className="text-sm text-muted-foreground uppercase tracking-wide">
              Participants
            </div>
          </div>

          {daysRemaining !== undefined && (
            <div className="bg-card rounded-xl p-6 border border-card-border col-span-2 md:col-span-1">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-chart-4/10 text-chart-4 mx-auto mb-3">
                <Trophy className="w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-1" data-testid="text-days-remaining">
                {daysRemaining}
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">
                Days Left
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
