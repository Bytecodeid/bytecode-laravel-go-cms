import { Head } from '@inertiajs/react';
import { AboutSection } from '@/components/landing/AboutSection';
import { BlogSection } from '@/components/landing/BlogSection';
import { ClientsSection } from '@/components/landing/ClientsSection';
import { Footer } from '@/components/landing/Footer';
import { HeroSection } from '@/components/landing/HeroSection';
import { Navbar } from '@/components/landing/Navbar';
import { type PublicService, ServicesSection } from '@/components/landing/ServicesSection';
import { WhyChooseUsSection } from '@/components/landing/WhyChooseUsSection';

interface WelcomeProps {
    laravelVersion?: string;
    services?: PublicService[];
}

export default function Welcome({ services = [] }: WelcomeProps) {
    return (
        <div className="bg-white text-gray-900 antialiased">
            <Head title="Bytecode Teknologi Indonesia">
                <meta
                    name="description"
                    content="Bytecode Teknologi Indonesia membantu bisnis, startup, dan inovator membangun solusi digital berbasis web, mobile, dan AI."
                />
            </Head>

            <Navbar />

            <main id="home">
                <HeroSection />
                <ClientsSection />
                <AboutSection />
                <ServicesSection services={services} />
                <WhyChooseUsSection />
                <BlogSection />
            </main>

            <Footer />
        </div>
    );
}
