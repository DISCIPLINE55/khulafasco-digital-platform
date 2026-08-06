import { HelmetProvider, Helmet } from "react-helmet-async";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SCHOOL } from "@/data/school";

const SITE_URL = "https://www.akais.edu.gh";
const DEFAULT_IMAGE = SCHOOL.crestUrl;

interface PageMetaProps {
  title: string;
  description: string;
  /** Canonical path, e.g. "/news" — defaults to current pathname */
  path?: string;
  /** Absolute URL of the page's featured image for OG/Twitter cards */
  image?: string;
  /** article | website — defaults to website */
  type?: "article" | "website";
}

const PageMeta = ({ title, description, path, image, type = "website" }: PageMetaProps) => {
  const fullTitle = title.includes(SCHOOL.shortName) ? title : `${title} | ${SCHOOL.shortName}`;
  const canonical = path ? `${SITE_URL}${path}` : undefined;
  const ogImage = image ?? DEFAULT_IMAGE;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:site_name" content={SCHOOL.name} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
};

export const AppWrapper = ({ children }: { children: React.ReactNode }) => (
  <HelmetProvider>
    <TooltipProvider>
      {children}
    </TooltipProvider>
  </HelmetProvider>
);

export default PageMeta;
