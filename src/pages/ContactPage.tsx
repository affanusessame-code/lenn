import { motion } from 'motion/react';
import { ContactSection } from '../components/ContactSection';
import { SocialStrip } from '../components/SocialStrip';

interface ContactPageProps {
  onOpenBooking: () => void;
}

export function ContactPage({ onOpenBooking }: ContactPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-20 sm:pt-24"
    >
      <ContactSection onOpenBooking={onOpenBooking} />
      <SocialStrip />
    </motion.div>
  );
}
