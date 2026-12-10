import Link from 'next/link';

export default function Home() {
    return (
        <main className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
            <section className="max-w-3xl">
                <p className="mb-4 text-sm font-semibold tracking-[0.12em] text-blue-700 dark:text-blue-300">
                    Multi Capital Blog
                </p>
                <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-950 dark:text-slate-100 sm:text-5xl">
                    資本のかたちを、
                    <span className="block text-blue-800 dark:text-blue-300">暮らしの視点から考える。</span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                    人生や暮らしを支えるものは、ひとつの物差しでは測れません。
                    さまざまな資本のあり方や関わり合いを、日々の気づきや経験をもとに記録・考察します。
                </p>
            </section>

            <section id="articles" aria-labelledby="articles-title" className="mt-20">
                <div className="mb-6 flex items-end justify-between border-b border-slate-200 pb-4 dark:border-slate-700">
                    <div>
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-300">現在公開中の記事</p>
                        <h2 id="articles-title" className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-100">
                            記事一覧
                        </h2>
                    </div>
                    <span className="text-sm text-slate-500 dark:text-slate-400">1件</span>
                </div>

                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900 sm:p-8">
                    <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">個人の資産形成</p>
                    <h3 className="mt-3 text-2xl font-bold leading-snug text-slate-900 dark:text-slate-100">
                        <Link
                            href="/articles/human-capital-investing"
                            className="underline decoration-transparent underline-offset-4 hover:decoration-blue-600 dark:hover:decoration-blue-300"
                        >
                            人的資本の運用について（個人版）
                        </Link>
                    </h3>
                    <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
                        自分の「稼ぐ力」を育て、守り、金融資産と組み合わせる。
                        個人の資産形成を人的資本の視点から考えます。
                    </p>
                    <Link
                        href="/articles/human-capital-investing"
                        className="mt-6 inline-flex font-semibold text-blue-800 hover:text-blue-950 dark:text-blue-300 dark:hover:text-blue-100"
                    >
                        記事を読む <span aria-hidden="true" className="ml-2">→</span>
                    </Link>
                </article>
            </section>
        </main>
    );
}
