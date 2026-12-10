import {describe, expect, it} from '@jest/globals';
import {render, screen, within} from '@testing-library/react';
import HumanCapitalInvestingArticle, {metadata} from '../../../../../src/app/articles/human-capital-investing/page';

describe('HumanCapitalInvestingArticle', () => {
    it('記事本文と一般情報であることの注意書きを表示する', () => {
        render(<HumanCapitalInvestingArticle/>);

        expect(metadata.title).toBe('人的資本の運用について（個人版）');
        expect(screen.getByRole('heading', {level: 1, name: '人的資本の運用について（個人版）'})).toBeTruthy();
        expect(screen.getByRole('heading', {level: 2, name: '人的資本とはなにか？'})).toBeTruthy();
        expect(screen.getByText(/教育・職業訓練・健康などへの投資を通じて人に蓄積され/)).toBeTruthy();
        expect(screen.getByText(/仕事を通じて賃金・報酬を得る力の基盤/)).toBeTruthy();
        const definitionSection = screen.getByRole('region', {name: '人的資本とはなにか？'});
        expect(within(definitionSection).getByRole('heading', {level: 3, name: '知識'})).toBeTruthy();
        expect(within(definitionSection).getByText(/HTTPやネットワーク、データベース/)).toBeTruthy();
        expect(within(definitionSection).getByRole('heading', {level: 3, name: '技能'})).toBeTruthy();
        expect(within(definitionSection).getByText(/コードの実装・レビュー、テスト作成/)).toBeTruthy();
        expect(within(definitionSection).getByRole('heading', {level: 3, name: '能力'})).toBeTruthy();
        expect(within(definitionSection).getByText(/曖昧な要求を整理して課題を分解し/)).toBeTruthy();
        expect(
            screen.getByRole('link', {name: '“Investment in Human Capital”'}).getAttribute('href')
        ).toBe('https://www.jstor.org/stable/1818907');
        expect(
            screen.getByRole('link', {
                name: 'Human Capital: A Theoretical and Empirical Analysis, with Special Reference to Education',
            }).getAttribute('href')
        ).toBe('https://press.uchicago.edu/ucp/books/book/chicago/H/bo3684031.html');
        const accumulationSection = screen.getByRole('region', {name: '人的資本の蓄積方法'});
        expect(within(accumulationSection).getByRole('heading', {level: 3, name: '知識'})).toBeTruthy();
        expect(within(accumulationSection).getByText(/技術書や公式ドキュメント、研修/)).toBeTruthy();
        expect(within(accumulationSection).getByRole('heading', {level: 3, name: '技能'})).toBeTruthy();
        expect(within(accumulationSection).getByText(/テストやコードレビューのフィードバック/)).toBeTruthy();
        expect(within(accumulationSection).getByRole('heading', {level: 3, name: '能力'})).toBeTruthy();
        expect(within(accumulationSection).getByText(/曖昧な要件や障害対応/)).toBeTruthy();
        const managementSection = screen.getByRole('region', {name: '人的資本の運用方法'});
        expect(within(managementSection).getByRole('heading', {level: 3, name: '人的資本の運用方針・戦略を立てる'})).toBeTruthy();
        expect(within(managementSection).getByText(/どんな働き方や生活を実現したいかを起点に考えます/)).toBeTruthy();
        expect(within(managementSection).getByText(/どのポジションで力を活かすか、どの力を伸ばすか、何に備えるか/)).toBeTruthy();
        expect(within(managementSection).getByRole('heading', {level: 3, name: '人的資本を活かすポジションを選択'})).toBeTruthy();
        expect(within(managementSection).getByText(/どの企業・職種・ポジションで活かすか/)).toBeTruthy();
        expect(within(managementSection).getByText(/専門医資格と診療経験を持つ医師/)).toBeTruthy();
        expect(within(managementSection).getByText(/これは仕事の価値の優劣ではなく/)).toBeTruthy();
        expect(within(managementSection).getByRole('heading', {level: 3, name: '自分の希望する働き方と照らす'})).toBeTruthy();
        expect(within(managementSection).getByText(/ITエンジニアも、技術を深める開発職/)).toBeTruthy();
        expect(within(managementSection).getByRole('heading', {level: 3, name: '人的資本のリスク管理'})).toBeTruthy();
        expect(within(managementSection).getByRole('heading', {level: 4, name: '特定企業・技術への依存とスキルの陳腐化'})).toBeTruthy();
        expect(within(managementSection).getByText(/経験に対する労働市場での評価に影響することがあります/)).toBeTruthy();
        expect(within(managementSection).getByRole('heading', {level: 4, name: '健康・休業・職場環境への備え'})).toBeTruthy();
        expect(within(managementSection).getByText(/失業・休職・育児休業、人間関係や職場環境の悪化/)).toBeTruthy();
        expect(within(managementSection).getByText(/公的制度や勤務先の制度、相談先/)).toBeTruthy();
        expect(within(managementSection).getByRole('heading', {level: 4, name: '収入源の分散と余力の確保'})).toBeTruthy();
        expect(within(managementSection).getByText(/収入源の分散や経済的自立を支える場合があります/)).toBeTruthy();
        expect(within(managementSection).getByText(/生活費の余裕と休息や学び直しに使う時間/)).toBeTruthy();
        const reviewSection = screen.getByRole('region', {name: '年に一度、自分の資本を棚卸しする'});
        expect(within(reviewSection).getByRole('heading', {level: 3, name: '投資のリバランスにならって注力先を見直す'})).toBeTruthy();
        expect(within(reviewSection).getByText(/限られた時間や労力をどこに使うか/)).toBeTruthy();
        expect(within(reviewSection).getByText(/人的資本の場合、知識や技能を数値化して目標比率にそろえるのではなく/)).toBeTruthy();
        expect(within(reviewSection).getByText(/担当業務やポジションを見直して実践機会を作る/)).toBeTruthy();
        expect(screen.queryByRole('heading', {level: 2, name: '育てるだけでなく、リスクから守る'})).toBeNull();
        expect(screen.queryByText(/扶養する家族がいる場合は/)).toBeNull();
        expect(screen.getByText(/一般的な考え方を紹介するもので/)).toBeTruthy();
        expect(screen.getByRole('link', {name: '← トップへ戻る'}).getAttribute('href')).toBe('/');
    });
});
