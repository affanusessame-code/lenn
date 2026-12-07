import { motion } from 'motion/react';
import { type CategorySlug } from '../config/categories';
import { Hero } from '../components/Hero';
import { BrandIntro } from '../components/BrandIntro';
import { PhotographyCollections } from '../components/PhotographyCollections';
import { PortfolioGallery } from '../components/PortfolioGallery';
import { PersonalCommercialSplit } from '../components/PersonalCommercialSplit';
import { ExperienceJourney } from '../components/ExperienceJourney';
import { PackagesShowcase } from '../components/PackagesShowcase';
import { WeddingFeature } from '../components/WeddingFeature';
import { SocialStrip } from '../components/SocialStrip';
import { ContactSection } from '../components/ContactSection';

interface HomePageProps {
  onOpenBooking: (category?: CategorySlug | '') => void;
}

export function HomePage({ onOpenBooking }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Hero onOpenBooking={() => onOpenBooking('')} />
      <BrandIntro />
      <PhotographyCollections onBookCategory={(cat) => onOpenBooking(cat)} />
      <PortfolioGallery compact />
      <PersonalCommercialSplit
        onOpenBooking={(group) =>
          onOpenBooking(group === 'personal' ? 'family' : 'brands')
        }
      />
      <ExperienceJourney />
      <PackagesShowcase onBookCategory={(cat) => onOpenBooking(cat)} />
      <WeddingFeature />
      <SocialStrip />
      <ContactSection onOpenBooking={() => onOpenBooking('')} />
    </motion.div>
  );
}
