
import HeroSection from "../components/HeroSection";

import {
  AiMentorSection,
  FeaturesSection,
  FinalCtaSection,
  InsightsSection,
  LearningJourneySection,
  RoadmapsSection,
} from "../components/HomeSections";

export default function HomePage() {
  return (
    <div className="eduagent-homepage" id="top">
      <HeroSection />
      <FeaturesSection />
      <RoadmapsSection />
      <LearningJourneySection />
      <AiMentorSection />
      <InsightsSection />
      <FinalCtaSection />
    </div>
  );
}
