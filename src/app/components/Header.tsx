'use client';

import Link from 'next/link';
import {useDarkMode} from './DarkModeProvider';

export default function Header() {
    const {theme, toggleTheme} = useDarkMode();

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
                <Link
                    href="/"
                    className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100"
                >
                    multi-capital-blog
                </Link>
                <nav aria-label="メインナビゲーション" className="flex items-center gap-3 sm:gap-6">
                    <Link
                        href="/#articles"
                        className="text-sm font-medium text-slate-600 hover:text-blue-700 dark:text-slate-300 dark:hover:text-blue-300"
                    >
                        記事一覧
                    </Link>
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={theme === 'light' ? 'ダークモードに切り替え' : 'ライトモードに切り替え'}
                        title={`現在: ${theme === 'light' ? 'ライトモード' : 'ダークモード'}`}
                        className="rounded-lg px-3 py-2 text-lg transition-colors hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                        <span aria-hidden="true">{theme === 'light' ? '☀️' : '🌙'}</span>
                    </button>
                </nav>
            </div>
        </header>
    );
}
