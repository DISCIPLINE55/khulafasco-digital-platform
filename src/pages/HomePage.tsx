import React from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import NewsEventsSection from '@/components/home/NewsEventsSection';
import QuickAccess from '@/components/home/QuickAccess';
import NewsletterSection from '@/components/home/NewsletterSection';

const HomePage: React.FC = () => {
  return (
    <PublicLayout>
      <HeroSection />
      <StatsSection />
      <WhyChooseUs />
      <NewsEventsSection />
      <QuickAccess />
      <NewsletterSection />
    </PublicLayout>
  );
};

export default HomePage;
