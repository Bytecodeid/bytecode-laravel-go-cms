import type { ReactNode } from 'react';

export interface PublicService {
    id: number;
    title: string;
    description: string;
}

interface ServiceItem {
    key: string | number;
    title: string;
    description: string;
    detail?: string;
}

interface ServiceIconPreset {
    bgClass: string;
    icon: ReactNode;
}

const SERVICE_ICON_PRESETS: ServiceIconPreset[] = [
    {
        bgClass: 'bg-blue-50',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-brand"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
            </svg>
        ),
    },
    {
        bgClass: 'bg-indigo-50',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-brand"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
            </svg>
        ),
    },
    {
        bgClass: 'bg-purple-50',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-brand"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
    },
    {
        bgClass: 'bg-teal-50',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-brand"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
            </svg>
        ),
    },
    {
        bgClass: 'bg-orange-50',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-brand"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                />
            </svg>
        ),
    },
    {
        bgClass: 'bg-pink-50',
        icon: (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-brand"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                />
            </svg>
        ),
    },
];

const DEFAULT_SERVICES: ServiceItem[] = [
    {
        key: 'web-application-development',
        title: 'Web Application Development',
        description:
            'Membangun sistem berbasis web yang scalable, secure, dan performa tinggi untuk mengoptimalkan operasional bisnis Anda.',
        detail: 'Spesialisasi: ERP, CRM, Dashboard Analytics, dan Sistem Manajemen Internal.',
    },
    {
        key: 'mobile-app-development',
        title: 'Mobile App Development',
        description:
            'Pengembangan aplikasi Android dan iOS dengan user experience kelas dunia dan performa yang sangat responsif.',
        detail: 'Cocok untuk: Startup Tech, Marketplace, dan layanan digital berbasis lokasi.',
    },
    {
        key: 'ai-integration-automation',
        title: 'AI Integration & Automation',
        description:
            'Transformasikan cara kerja bisnis Anda dengan kecerdasan buatan untuk efisiensi operasional harian yang maksimal.',
        detail: 'Solusi: AI Chatbots, recommendation engines, dan automation workflow berbasis data.',
    },
    {
        key: 'system-integration',
        title: 'System Integration',
        description:
            'Menghubungkan berbagai sistem dan data silo agar berjalan seamless dan selaras dalam satu ekosistem digital.',
        detail: 'Layanan: API integration, payment gateway, dan sinkronisasi third-party services.',
    },
    {
        key: 'iot-hardware-development',
        title: 'IoT & Hardware Development',
        description:
            'Menjembatani dunia fisik dan digital dengan solusi perangkat pintar yang terhubung secara real-time.',
        detail: 'Aplikasi: smart monitoring, industrial IoT, dan monitoring perangkat jarak jauh.',
    },
    {
        key: 'ui-ux-design-prototyping',
        title: 'UI/UX Design & Prototyping',
        description:
            'Menciptakan desain antarmuka yang intuitif dan pengalaman pengguna yang memikat untuk memperkuat loyalitas pelanggan serta konversi.',
        detail: 'Layanan: UI design, wireframing, high-fidelity prototyping, dan user research.',
    },
];

interface ServicesSectionProps {
    services: PublicService[];
}

export function ServicesSection({ services }: ServicesSectionProps) {
    const items: ServiceItem[] =
        services.length > 0
            ? services.map((service) => ({
                  key: service.id,
                  title: service.title,
                  description: service.description,
              }))
            : DEFAULT_SERVICES;

    return (
        <section id="services" className="relative overflow-hidden bg-white py-24 sm:py-32">
            <div className="absolute top-0 right-0 -mt-20 -mr-20 opacity-10">
                <svg width="404" height="384" fill="none" viewBox="0 0 404 384">
                    <defs>
                        <pattern id="service-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                            <rect x="0" y="0" width="4" height="4" className="text-gray-200" fill="currentColor" />
                        </pattern>
                    </defs>
                    <rect width="404" height="384" fill="url(#service-grid)" />
                </svg>
            </div>

            <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
                <div className="mb-10 flex flex-col items-center justify-center text-center">
                    <h2 className="mb-2 text-sm font-bold tracking-widest text-brand uppercase">Layanan Kami</h2>
                    <h3 className="mb-4 text-3xl font-extrabold text-[#002b49] md:text-5xl">
                        Solusi Digital <span className="text-brand">End-to-End</span> untuk Bisnis Modern
                    </h3>
                    <p className="max-w-screen-md text-lg text-gray-500 md:text-xl">
                        Kami menyediakan layanan teknologi lengkap untuk membantu bisnis Anda berkembang di era digital,
                        mulai dari pengembangan aplikasi hingga integrasi AI.
                    </p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((service, index) => {
                        const preset = SERVICE_ICON_PRESETS[index % SERVICE_ICON_PRESETS.length]!;
                        return (
                            <article
                                key={service.key}
                                className="group relative flex flex-col rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >
                                <div
                                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 group-hover:rotate-3 ${preset.bgClass}`}
                                >
                                    {preset.icon}
                                </div>
                                <h4 className="mb-3 text-xl font-bold text-[#002b49] transition-colors group-hover:text-brand">
                                    {service.title}
                                </h4>
                                <p className="mb-4 leading-relaxed text-gray-500">{service.description}</p>
                                {service.detail && <p className="mb-6 text-sm text-gray-400">{service.detail}</p>}
                                <div className="mt-auto">
                                    <a
                                        href="#footer"
                                        className="flex items-center gap-1 text-sm font-bold text-brand transition hover:text-brand-hover"
                                    >
                                        READ MORE
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-4 w-4 transition-transform group-hover:translate-x-1"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="3"
                                                d="M14 5l7 7m0 0l-7 7m7-7H3"
                                            />
                                        </svg>
                                    </a>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
