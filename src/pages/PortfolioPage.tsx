import { motion } from 'motion/react';
import { PortfolioGallery } from '../components/PortfolioGallery';
import { ContactSection } from '../components/ContactSection';

interface PortfolioPageProps {
  onOpenBooking: () => void;
}

export function PortfolioPage({ onOpenBooking }: PortfolioPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-20 sm:pt-24"
    >
      <PortfolioGallery />
      <ContactSection onOpenBooking={onOpenBooking} />
    </motion.div>
  );
}
