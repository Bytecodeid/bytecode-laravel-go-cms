import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle({ className = '' }: { className?: string }) {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        setIsDark(document.documentElement.classList.contains('dark'));
    }, []);

    function toggleTheme() {
        const nextDark = document.documentElement.classList.toggle('dark');
        try {
            localStorage.setItem('theme', nextDark ? 'dark' : 'light');
        } catch {
            // Ignore storage restrictions
        }
        setIsDark(nextDark);
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
            className={`rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 focus:outline-none dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white ${className}`}
        >
            {isDark ? (
                <Sun className="h-5 w-5 text-amber-400" />
            ) : (
                <Moon className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:text-gray-400" />
            )}
        </button>
    );
}
