export function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-[#f3f5f9] py-16 md:py-24 lg:py-32">
            <div className="absolute top-0 left-0 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
                <svg width="400" height="400" viewBox="0 0 400 400" fill="none">
                    <path d="M400 0L0 400V0H400Z" fill="#00264D" fillOpacity="0.1" />
                </svg>
            </div>

            <div className="absolute top-20 left-10 hidden animate-pulse lg:block">
                <div className="h-64 w-64 rounded-full bg-brand opacity-20 blur-3xl" />
            </div>

            <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
                <div className="flex flex-col items-center justify-between gap-12 lg:flex-row">
                    <div className="z-10 flex flex-col items-start lg:w-1/2">
                        <span className="mb-4 text-xs font-bold tracking-[0.2em] text-gray-500 uppercase">
                            SOLUTION FOR YOUR IT BUSINESS
                        </span>

                        <h1 className="mb-8 text-5xl font-extrabold text-gray-900 md:text-6xl lg:text-7xl lg:leading-[1.1]">
                            Transforming Ideas Into <br />
                            <span className="text-brand">Scalable Digital Solutions</span>
                        </h1>

                        <p className="mb-10 max-w-lg text-lg leading-relaxed text-gray-500">
                            Bytecode Teknologi Indonesia membantu bisnis, startup, dan inovator membangun aplikasi
                            berbasis web, mobile, dan AI secara cepat, scalable, dan future-ready.
                        </p>

                        <div className="flex flex-wrap items-center gap-6">
                            <a
                                href="#footer"
                                className="rounded-lg border-2 border-transparent bg-white px-8 py-4 text-base font-bold text-brand shadow-md transition-all hover:border-brand hover:bg-transparent"
                            >
                                Konsultasi Gratis
                            </a>

                            <a
                                href="#clients"
                                className="text-base font-bold text-gray-600 hover:text-brand hover:underline"
                            >
                                Lihat Portfolio
                            </a>
                        </div>

                        <p className="mt-12 text-sm text-gray-400 italic">
                            &quot;Dari ide sederhana hingga sistem kompleks - kami bantu wujudkan dengan teknologi
                            terbaik.&quot;
                        </p>
                    </div>

                    <div className="relative flex justify-center lg:w-1/2 lg:justify-end">
                        <div className="relative z-10 w-full max-w-[500px]">
                            <div className="clip-diamond aspect-square overflow-hidden bg-gray-200 shadow-2xl transition-transform hover:scale-[1.02]">
                                <img
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&q=75&fit=crop&w=1000"
                                    alt="Tech Collaboration"
                                    className="h-full w-full object-cover pr-24"
                                />
                            </div>

                            <div className="absolute bottom-10 -left-10 h-24 w-24 rounded-full bg-brand opacity-90 shadow-lg" />
                            <div className="absolute -top-10 -right-0 h-16 w-16 rounded-full bg-brand opacity-80 shadow-lg" />

                            <div className="absolute top-1/2 -right-8 -translate-y-1/2 opacity-30">
                                <svg width="100" height="100" fill="none" viewBox="0 0 100 100" className="text-brand">
                                    <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                                        <circle cx="2" cy="2" r="2" fill="currentColor" />
                                    </pattern>
                                    <rect width="100" height="100" fill="url(#dots)" />
                                </svg>
                            </div>
                        </div>

                        <div className="clip-diamond absolute top-1/2 left-1/2 hidden aspect-square w-full max-w-[520px] -translate-x-1/2 -translate-y-1/2 border-2 border-brand opacity-10 lg:block" />
                    </div>
                </div>
            </div>
        </section>
    );
}
