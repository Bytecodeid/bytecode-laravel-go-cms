const ARTICLES = [
    {
        category: 'Business',
        author: 'Andi Pratama',
        authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&q=75&fit=crop&w=100',
        date: '20 Mar 2026',
        title: 'Pentingnya Transformasi Digital bagi Pertumbuhan Bisnis Modern',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&q=75&fit=crop&w=600',
        alt: 'Pentingnya Transformasi Digital',
    },
    {
        category: 'Development',
        author: 'Siti Rahma',
        authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&q=75&fit=crop&w=100',
        date: '15 Mar 2026',
        title: 'Tips Membangun Aplikasi Mobile yang Scalable dan User-Friendly',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&q=75&fit=crop&w=600',
        alt: 'Tips Membangun Aplikasi Mobile',
    },
    {
        category: 'Technology',
        author: 'Budi Santoso',
        authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&q=75&fit=crop&w=100',
        date: '10 Mar 2026',
        title: 'Bagaimana AI Integrasi Mengubah Cara Kerja Industri Saat Ini',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&q=75&fit=crop&w=600',
        alt: 'Bagaimana AI Integrasi Mengubah Industri',
    },
];

export function BlogSection() {
    return (
        <section id="blog" className="relative overflow-hidden bg-gray-50/50 py-24 sm:py-32">
            <div className="absolute top-0 left-0 -translate-x-1/2 opacity-20">
                <div className="h-96 w-96 rounded-full bg-brand/20 blur-3xl" />
            </div>
            <div className="absolute right-0 bottom-0 translate-x-1/2 opacity-20">
                <div className="h-96 w-96 rounded-full bg-blue-200 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-screen-2xl px-4 md:px-8">
                <div className="mb-16 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-light bg-white px-4 py-2 shadow-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand/40 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                        </span>
                        <span className="text-xs font-bold tracking-widest text-brand uppercase">
                            Terbaru dari Blog
                        </span>
                    </div>
                    <h2 className="mt-8 text-4xl font-black tracking-tight text-gray-900 md:text-6xl">
                        News &amp;{' '}
                        <span className="bg-gradient-to-r from-brand to-blue-800 bg-clip-text text-transparent">
                            Updates
                        </span>
                    </h2>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
                        Wawasan teknologi terbaru, tips pengembangan, dan berita industri untuk membantu Anda tetap
                        terdepan.
                    </p>
                </div>

                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                    {ARTICLES.map((article) => (
                        <article
                            key={article.title}
                            className="group flex flex-col rounded-[2.5rem] bg-white p-4 shadow-xl shadow-gray-200/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-brand-light"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                                <img
                                    src={article.image}
                                    alt={article.alt}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                                />
                                <div className="absolute top-4 left-4 rounded-xl bg-white/70 px-4 py-2 text-xs font-bold text-brand backdrop-blur-md">
                                    {article.category}
                                </div>
                                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-2xl bg-gray-900/40 px-3 py-1.5 text-white backdrop-blur-md">
                                    <img
                                        src={article.authorAvatar}
                                        alt={article.author}
                                        loading="lazy"
                                        className="h-6 w-6 rounded-full border border-white/50"
                                    />
                                    <span className="text-[10px] font-medium tracking-wide">By {article.author}</span>
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col p-6 pt-8">
                                <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-widest text-gray-400 uppercase">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-4 w-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                        />
                                    </svg>
                                    {article.date}
                                </div>
                                <h3 className="relative mb-8 text-2xl leading-tight font-bold text-gray-900 transition-colors group-hover:text-brand">
                                    {article.title}
                                    <span className="absolute -bottom-2 left-0 h-0.5 w-0 bg-brand transition-all duration-300 group-hover:w-full" />
                                </h3>
                                <div className="mt-auto flex items-center justify-between">
                                    <a
                                        href="#footer"
                                        className="group/link flex items-center gap-2 text-sm font-black text-gray-900"
                                    >
                                        Read Story
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-5 w-5 transition-transform group-hover/link:translate-x-2"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <a
                        href="#footer"
                        className="group relative inline-flex items-center gap-4 overflow-hidden rounded-[2rem] bg-gray-900 px-12 py-5 text-lg font-bold text-white transition-all hover:bg-brand hover:px-14 hover:shadow-[0_20px_50px_rgba(0,38,77,0.3)]"
                    >
                        <span className="relative z-10">Lihat Semua Artikel</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="relative z-10 h-6 w-6 transition-transform group-hover:translate-x-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-brand-hover to-brand transition-transform duration-500 group-hover:translate-x-0" />
                    </a>
                </div>
            </div>
        </section>
    );
}
