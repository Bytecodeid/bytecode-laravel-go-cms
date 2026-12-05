const STRENGTHS = [
    {
        number: '#1',
        title: 'Business-Oriented Approach',
        description: 'Kami fokus pada solusi yang berdampak langsung ke bisnis, bukan sekadar coding.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&q=75&fit=crop&w=500',
        alt: 'Business-Oriented Approach',
    },
    {
        number: '#2',
        title: 'Scalable & Future-Ready',
        description: 'Arsitektur sistem dirancang untuk berkembang seiring pertumbuhan bisnis Anda.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&q=75&fit=crop&w=500',
        alt: 'Scalable & Future-Ready',
    },
    {
        number: '#3',
        title: 'Agile & Fast Delivery',
        description: 'Metodologi agile memungkinkan pengembangan cepat tanpa mengorbankan kualitas.',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&q=75&fit=crop&w=500',
        alt: 'Agile & Fast Delivery',
    },
    {
        number: '#4',
        title: 'Transparent & Collaborative',
        description: 'Kami bekerja secara terbuka, komunikatif, dan melibatkan Anda di setiap tahap.',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&q=75&fit=crop&w=500',
        alt: 'Transparent & Collaborative',
    },
    {
        number: '#5',
        title: 'Tech Expertise',
        description: 'Tim kami berpengalaman dalam berbagai stack modern: Web, Mobile, Cloud, dan AI.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&q=75&fit=crop&w=500',
        alt: 'Tech Expertise',
    },
    {
        number: '#6',
        title: 'Custom Solution (No Template)',
        description: 'Setiap solusi dibuat khusus sesuai kebutuhan, bukan produk template.',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&q=75&fit=crop&w=500',
        alt: 'Custom Solution',
    },
];

export function WhyChooseUsSection() {
    return (
        <section id="why-choose-us" className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-screen-2xl px-4 md:px-8">
                <div className="mb-16 flex flex-col items-start justify-between gap-8 md:flex-row lg:mb-24">
                    <div className="max-w-xl">
                        <span className="mb-2 block text-xs font-bold tracking-widest text-brand uppercase">
                            OUR STRENGTH
                        </span>
                        <h2 className="text-4xl font-extrabold text-[#002b49] md:text-5xl lg:leading-tight">
                            Mengapa Harus <br />
                            Bytecode Teknologi?
                        </h2>
                    </div>
                    <div className="max-w-xl self-end">
                        <p className="text-xl leading-relaxed font-medium text-[#002b49] md:text-2xl">
                            Kami bukan hanya developer, tapi partner teknologi jangka panjang yang tepat untuk kebutuhan
                            digitalisasi bisnis Anda.
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {STRENGTHS.map((item) => (
                        <article
                            key={item.number}
                            className="group relative h-[450px] overflow-hidden rounded-3xl bg-gray-100 shadow-md transition-all duration-500 hover:shadow-2xl"
                        >
                            <img
                                src={item.image}
                                alt={item.alt}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#002b49] via-transparent to-transparent opacity-80" />
                            <div className="absolute inset-x-0 bottom-0 p-8">
                                <span className="mb-2 block text-2xl font-black text-white opacity-90">
                                    {item.number}
                                </span>
                                <h3 className="mb-2 text-2xl font-bold text-white transition-colors group-hover:text-indigo-200">
                                    {item.title}
                                </h3>
                                <p className="max-h-0 overflow-hidden text-gray-300 transition-all duration-500 group-hover:mt-4 group-hover:max-h-32">
                                    {item.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
