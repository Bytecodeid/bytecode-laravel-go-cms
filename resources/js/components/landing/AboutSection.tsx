const MISSIONS = [
    {
        title: 'Digital Transformation',
        description: 'Membantu bisnis bertransformasi secara digital untuk efisiensi dan pertumbuhan.',
    },
    {
        title: 'High Quality Products',
        description: 'Membangun produk teknologi berkualitas tinggi dengan standar industri terbaik.',
    },
    {
        title: 'Scalable Solutions',
        description: 'Memberikan solusi yang scalable dan berkelanjutan untuk masa depan bisnis Anda.',
    },
];

function CheckBadge() {
    return (
        <div className="z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                />
            </svg>
        </div>
    );
}

export function AboutSection() {
    return (
        <section id="about" className="bg-[#f8fbfe] py-16 md:py-24">
            <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
                    <div className="relative">
                        <div className="h-full overflow-hidden rounded-3xl bg-gray-100 shadow-xl lg:h-[600px]">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&q=75&fit=crop&w=1000"
                                loading="lazy"
                                alt="Bytecode Team"
                                className="h-full w-full object-cover object-center"
                            />
                        </div>

                        <div className="absolute -top-10 -right-4 flex h-40 w-40 flex-col items-center justify-center rounded-full bg-white shadow-2xl transition-transform hover:scale-105 md:top-10 md:-right-12">
                            <span className="text-4xl font-bold text-brand">2021</span>
                            <span className="text-center text-xs font-semibold tracking-wider text-gray-500 uppercase">
                                Year of <br /> establishment
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <div className="mb-4 inline-block self-start rounded-md bg-brand-light px-3 py-1 text-xs font-bold tracking-widest text-brand uppercase">
                            Who We Are
                        </div>
                        <h2 className="mb-6 text-4xl font-extrabold text-[#002b49] md:text-5xl lg:leading-tight">
                            Tentang Bytecode <br />
                            <span className="text-brand">Teknologi Indonesia</span>
                        </h2>
                        <p className="mb-8 text-lg leading-relaxed text-gray-500">
                            Bytecode Teknologi Indonesia adalah software house dan IT consultant yang berfokus pada
                            transformasi ide menjadi solusi digital yang nyata.
                        </p>

                        <div className="mb-10 rounded-2xl border-l-4 border-brand bg-white p-6 shadow-sm">
                            <p className="text-gray-600 italic">
                                &quot;Kami percaya bahwa teknologi bukan hanya alat, tetapi enabler untuk pertumbuhan
                                bisnis. Dengan pendekatan kolaboratif, kami membantu klien dari berbagai industri untuk
                                membangun produk digital yang impactful.&quot;
                            </p>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                            <div className="flex gap-4">
                                <CheckBadge />
                                <div>
                                    <h4 className="text-lg font-bold text-gray-900">Visi Kami</h4>
                                    <p className="text-gray-500">
                                        Menjadi partner teknologi terpercaya dalam membangun solusi digital inovatif.
                                    </p>
                                </div>
                            </div>

                            <div className="relative space-y-8 pl-4">
                                <div className="absolute top-4 bottom-4 left-7 w-px border-l-2 border-dashed border-brand/20" />

                                {MISSIONS.map((mission) => (
                                    <div key={mission.title} className="relative flex items-start gap-4">
                                        <CheckBadge />
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">{mission.title}</h4>
                                            <p className="text-gray-500">{mission.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
