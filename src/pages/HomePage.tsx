import React from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import NewsEventsSection from '@/components/home/NewsEventsSection';
import QuickAccess from '@/components/home/QuickAccess';
import NewsletterSection from '@/components/home/NewsletterSection';
import PageMeta from '@/components/common/PageMeta';
import { SCHOOL } from '@/data/school';

const HomePage: React.FC = () => {
  return (
    <PublicLayout>
      <PageMeta
        title={`${SCHOOL.shortName} — ${SCHOOL.tagline}`}
        description={`${SCHOOL.name} is a leading Islamic senior high school in Ghana offering General Arts, Business, Home Economics, and Agriculture programmes.`}
        path="/"
        image={SCHOOL.crestUrl}
      />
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
