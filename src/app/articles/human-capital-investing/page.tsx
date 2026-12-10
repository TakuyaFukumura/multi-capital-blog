import type {Metadata} from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "人的資本の運用について（個人版）",
    description: "自分の稼ぐ力を育て、守り、金融資産と組み合わせる考え方を解説します。",
};

export default function HumanCapitalInvestingArticle() {
    return (
        <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
            <article className="rounded-2xl bg-white p-6 shadow-lg dark:bg-slate-900 sm:p-10">
                <Link
                    href="/"
                    className="text-sm font-medium text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-100"
                >
                    ← トップへ戻る
                </Link>

                <header className="mb-10 mt-8 border-b border-gray-200 pb-8 dark:border-slate-700">
                    <p className="mb-3 text-sm font-semibold tracking-wide text-blue-700 dark:text-blue-300">
                        個人の資産形成
                    </p>
                    <h1 className="mb-4 text-3xl font-bold leading-tight text-gray-900 dark:text-slate-100 sm:text-4xl">
                        人的資本の運用について（個人版）
                    </h1>
                    <p className="text-lg leading-8 text-gray-600 dark:text-slate-300">
                        自分の「稼ぐ力」を育て、守り、金融資産と組み合わせる
                    </p>
                </header>

                <div className="space-y-8 text-base leading-8 text-gray-700 dark:text-slate-200">
                    <section aria-labelledby="what-is-human-capital">
                        <h2 id="what-is-human-capital" className="mb-4 border-l-4 border-blue-500 pl-4 text-2xl font-bold leading-tight text-gray-900 dark:border-blue-400 dark:text-slate-100">
                            人的資本とはなにか？
                        </h2>
                        <p>
                            経済学の人的資本理論では、教育・職業訓練・健康などへの投資を通じて人に蓄積され、
                            生産性や所得に影響する知識・技能・能力を「人的資本」と捉えます
                            <a
                                href="https://www.jstor.org/stable/1818907"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-1 font-medium text-blue-700 underline dark:text-blue-300"
                            >
                                [1]
                            </a>
                            <a
                                href="https://press.uchicago.edu/ucp/books/book/chicago/H/bo3684031.html"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-1 font-medium text-blue-700 underline dark:text-blue-300"
                            >
                                [2]
                            </a>
                            。こうした要素は、働く力や将来にわたって収入を得る力の基盤になります。
                        </p>
                        <div className="mt-6 space-y-4">
                            <section aria-labelledby="human-capital-knowledge">
                                <h3 id="human-capital-knowledge" className="mb-2 border-b border-blue-200 pb-2 text-lg font-semibold text-blue-800 dark:border-slate-700 dark:text-blue-300">
                                    知識
                                </h3>
                                <p>
                                    HTTPやネットワーク、データベース、OS、セキュリティの原則、担当する業務領域の仕組みなど、設計や判断の土台となる理解です。
                                </p>
                            </section>
                            <section aria-labelledby="human-capital-skills">
                                <h3 id="human-capital-skills" className="mb-2 border-b border-blue-200 pb-2 text-lg font-semibold text-blue-800 dark:border-slate-700 dark:text-blue-300">
                                    技能
                                </h3>
                                <p>
                                    コードの実装・レビュー、テスト作成、ログ調査、障害の切り分けなど、知識を使って作業を完遂する技術です。
                                </p>
                            </section>
                            <section aria-labelledby="human-capital-abilities">
                                <h3 id="human-capital-abilities" className="mb-2 border-b border-blue-200 pb-2 text-lg font-semibold text-blue-800 dark:border-slate-700 dark:text-blue-300">
                                    能力
                                </h3>
                                <p>
                                    曖昧な要求を整理して課題を分解し、品質・納期・保守性のバランスを判断する力や、
                                    関係者と協働して解決策を形にする力です。
                                </p>
                            </section>
                        </div>
                    </section>

                    <section aria-labelledby="human-capital-accumulation">
                        <h2 id="human-capital-accumulation" className="mb-4 border-l-4 border-blue-500 pl-4 text-2xl font-bold leading-tight text-gray-900 dark:border-blue-400 dark:text-slate-100">
                            人的資本の蓄積方法
                        </h2>
                        <div className="space-y-4">
                            <section aria-labelledby="accumulate-knowledge">
                                <h3 id="accumulate-knowledge" className="mb-2 border-b border-blue-200 pb-2 text-lg font-semibold text-blue-800 dark:border-slate-700 dark:text-blue-300">
                                    知識
                                </h3>
                                <p>
                                    技術書や公式ドキュメント、研修などで体系的に学び、仕組みや設計の理由を自分の言葉で整理します。
                                    担当する業務の用語やルールを調べることも、知識を広げる方法です。
                                </p>
                            </section>
                            <section aria-labelledby="accumulate-skills">
                                <h3 id="accumulate-skills" className="mb-2 border-b border-blue-200 pb-2 text-lg font-semibold text-blue-800 dark:border-slate-700 dark:text-blue-300">
                                    技能
                                </h3>
                                <p>
                                    学んだ知識を小さな実装や業務改善で使い、テストやコードレビューのフィードバックを受けて改善します。
                                    実務や個人プロジェクトで試行を重ね、再現性のある技術として身につけます。
                                </p>
                            </section>
                            <section aria-labelledby="accumulate-abilities">
                                <h3 id="accumulate-abilities" className="mb-2 border-b border-blue-200 pb-2 text-lg font-semibold text-blue-800 dark:border-slate-700 dark:text-blue-300">
                                    能力
                                </h3>
                                <p>
                                    曖昧な要件や障害対応など正解が一つではない課題に取り組み、情報を整理して優先順位を決め、
                                    周囲と解決策を進めます。判断の理由や結果を振り返り、次に活かせる経験として蓄積します。
                                </p>
                            </section>
                        </div>
                    </section>

                    <section aria-labelledby="human-capital-foundation">
                        <h2 id="human-capital-foundation" className="mb-4 border-l-4 border-blue-500 pl-4 text-2xl font-bold leading-tight text-gray-900 dark:border-blue-400 dark:text-slate-100">
                            人的資本は「稼ぐ力」の土台
                        </h2>
                        <p>
                            仕事の専門性、経験、学び続ける力、周囲と協力する力、健康状態などは、働き方や収入の選択肢に影響します。
                            ただし、年収だけで人的資本の価値が決まるわけではありません。仕事を選べる自由、働き続けられる健康、
                            生活に合わせて働き方を変えられる柔軟さも大切な要素です。
                        </p>
                    </section>

                    <section aria-labelledby="human-capital-management">
                        <h2 id="human-capital-management" className="mb-4 border-l-4 border-blue-500 pl-4 text-2xl font-bold leading-tight text-gray-900 dark:border-blue-400 dark:text-slate-100">
                            人的資本の運用方法
                        </h2>
                        <p>
                            運用では、持っている知識・技能・能力を棚卸しし、どの役割や働き方で活かすかを考えます。
                            たとえばITエンジニアが専門技術を深めるか、設計やチーム連携など守備範囲を広げるかは、
                            目指すキャリアや仕事の環境によって変わります。
                        </p>
                        <p className="mt-3">
                            選んだ方向に向けて学習や実務の機会を選び、得られた成果・負担・健康への影響を振り返って次の判断につなげます。
                            資格取得や学習時間そのものを目標にせず、力を活かす場面と生活とのバランスを見ながら続けることが大切です。
                        </p>
                    </section>

                    <section aria-labelledby="grow-human-capital">
                        <h2 id="grow-human-capital" className="mb-4 border-l-4 border-blue-500 pl-4 text-2xl font-bold leading-tight text-gray-900 dark:border-blue-400 dark:text-slate-100">
                            学びを小さく試して、力に変える
                        </h2>
                        <p>
                            人的資本への投資は、高額な資格や講座を申し込むことだけではありません。
                            まずは今の仕事や将来やりたい仕事で必要な力を調べ、短い学習や小さな実践から始める方法があります。
                            学んだ内容を仕事で使う、成果を振り返る、次に必要な力を見直す。この循環が、知識を実際に活かせる経験へとつなげます。
                        </p>
                        <p className="mt-3">
                            お金や時間をかける前に、「何を変えたいのか」「学んだことをどこで試すのか」を言葉にしておくと、
                            学習が目的化しにくくなります。資格の取得や転職による収入増は保証されないため、
                            期待できる効果だけでなく、費用や時間、うまくいかなかった場合の負担も考えておきましょう。
                        </p>
                    </section>

                    <section aria-labelledby="protect-human-capital">
                        <h2 id="protect-human-capital" className="mb-4 border-l-4 border-blue-500 pl-4 text-2xl font-bold leading-tight text-gray-900 dark:border-blue-400 dark:text-slate-100">
                            育てるだけでなく、リスクから守る
                        </h2>
                        <p>
                            収入が一つの勤務先や特定の技能に偏っていると、転職や業界の変化、病気やけがなどの影響を受けやすくなります。
                            生活費の余裕を持つ、健康を保つ、別の職場でも活かせる技能を身につけるといった備えは、
                            人的資本から得る収入が途切れるリスクを和らげます。
                        </p>
                        <p className="mt-3">
                            扶養する家族がいる場合は、公的保障や勤務先の制度を確認したうえで、必要な保障を考えることも大切です。
                            保険は安心のための手段ですが、保障内容や保険料は商品ごとに異なります。
                            自分の状況に照らし、必要性を確かめて選びましょう。
                        </p>
                    </section>

                    <section aria-labelledby="review-plan">
                        <h2 id="review-plan" className="mb-4 border-l-4 border-blue-500 pl-4 text-2xl font-bold leading-tight text-gray-900 dark:border-blue-400 dark:text-slate-100">
                            年に一度、自分の資本を棚卸しする
                        </h2>
                        <p>
                            人的資本は一度身につけたら固定されるものではありません。仕事や生活の変化に合わせて、
                            得意なこと、学びたいこと、収入が途切れた場合の備えを定期的に振り返ってみましょう。
                            「今年伸ばす力を一つ決める」「試す機会を作る」「生活防衛の備えを確認する」など、
                            小さな行動に落とし込めば続けやすくなります。
                        </p>
                    </section>

                    <section aria-labelledby="references">
                        <h2 id="references" className="mb-4 border-l-4 border-blue-500 pl-4 text-2xl font-bold leading-tight text-gray-900 dark:border-blue-400 dark:text-slate-100">
                            参考文献
                        </h2>
                        <ol className="list-decimal space-y-2 pl-6">
                            <li>
                                Schultz, T. W. (1961).{" "}
                                <a
                                    href="https://www.jstor.org/stable/1818907"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-blue-700 underline dark:text-blue-300"
                                >
                                    “Investment in Human Capital”
                                </a>
                                . <em>The American Economic Review</em>, 51(1), 1–17.
                            </li>
                            <li>
                                Becker, G. S. (1993).{" "}
                                <a
                                    href="https://press.uchicago.edu/ucp/books/book/chicago/H/bo3684031.html"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium text-blue-700 underline dark:text-blue-300"
                                >
                                    <em>Human Capital: A Theoretical and Empirical Analysis, with Special Reference to Education</em>
                                </a>
                                {" "}(3rd ed.). University of Chicago Press.
                            </li>
                        </ol>
                    </section>

                    <p className="border-l-4 border-blue-400 bg-blue-50 p-4 text-sm leading-7 text-gray-700 dark:border-blue-500 dark:bg-slate-800 dark:text-slate-300">
                        この記事は個人の資産形成についての一般的な考え方を紹介するもので、特定の金融商品や保険を勧めるものではありません。
                        学習や投資の効果、将来の収入を保証するものでもありません。個別の判断は、ご自身の状況や必要に応じて専門家に相談のうえ行ってください。
                    </p>
                </div>
            </article>
        </main>
    );
}
