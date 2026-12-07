import { motion } from 'motion/react';
import { type CategorySlug } from '../config/categories';
import { PackagesShowcase } from '../components/PackagesShowcase';
import { ExperienceJourney } from '../components/ExperienceJourney';
import { WeddingFeature } from '../components/WeddingFeature';

interface PackagesPageProps {
  onOpenBooking: (category?: CategorySlug | '') => void;
}

export function PackagesPage({ onOpenBooking }: PackagesPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-20 sm:pt-24"
    >
      <PackagesShowcase onBookCategory={(cat) => onOpenBooking(cat)} />
      <ExperienceJourney />
      <WeddingFeature />
    </motion.div>
  );
}
