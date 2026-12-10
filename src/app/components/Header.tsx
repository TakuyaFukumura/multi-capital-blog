import Link from 'next/link';

export default function Header() {
    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
                <Link
                    href="/"
                    className="text-lg font-bold tracking-tight text-slate-900"
                >
                    multi-capital-blog
                </Link>
                <Link
                    href="/#articles"
                    className="text-sm font-medium text-slate-600 hover:text-blue-700"
                >
                    記事一覧
                </Link>
            </div>
        </header>
    );
}
