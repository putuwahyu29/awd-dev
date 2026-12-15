import { getProjects } from '@/lib/projects';
import { getApps } from '@/lib/apps';
import { getPublications } from '@/lib/publications';
import { getCertifications } from '@/lib/certifications';
import { getHeroData } from '@/lib/hero';
import { getAboutData } from '@/lib/about';
import { getContactData } from '@/lib/contact';
import { getLatestBlogPosts } from '@/lib/rss';
import { getGitHubRepos } from '@/lib/github';
import { getSpeakingEvents } from '@/lib/speaking';
import { getFeaturedTikTokVideos } from '@/lib/tiktok';

import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import FeaturedAppsSection from '@/components/FeaturedAppsSection';
import CredentialsSection from '@/components/CredentialsSection';
import BlogFeed from '@/components/BlogFeed';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const revalidate = 3600;

export default async function HomePage() {
  const [projects, apps, publications, officialCerts] = await Promise.all([
    getProjects(),
    getApps(),
    getPublications(),
    getCertifications(),
  ]);

  const [heroData, aboutData, contactData] = await Promise.all([
    getHeroData(),
    getAboutData(),
    getContactData(),
  ]);

  const [blogPosts, githubRepos, speakingEvents, tiktokFeed] = await Promise.all([
    getLatestBlogPosts(3),
    getGitHubRepos(3),
    getSpeakingEvents(),
    getFeaturedTikTokVideos(3),
  ]);

  return (
    <div className="bg-main text-main flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      <Navbar />

      <main>
        <HeroSection data={heroData} />
        <AboutSection data={aboutData} />

        <FeaturedAppsSection apps={apps} />

        <ProjectsSection initialProjects={projects} isHomePage={true} limit={6} />

        <CredentialsSection
          publications={publications}
          certifications={officialCerts}
          repos={githubRepos}
          speakingEvents={speakingEvents}
        />

        <BlogFeed posts={blogPosts} tiktok={tiktokFeed} />

        <ContactSection data={contactData} />
      </main>

      <Footer />
    </div>
  );
}
