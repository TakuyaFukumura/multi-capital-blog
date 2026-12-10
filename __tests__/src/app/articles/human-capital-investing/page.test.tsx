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
        expect(within(managementSection).getByRole('heading', {level: 3, name: '知識・技能を活かす場所を選ぶ'})).toBeTruthy();
        expect(within(managementSection).getByText(/どの企業・職種・ポジションで活かすか/)).toBeTruthy();
        expect(within(managementSection).getByRole('heading', {level: 3, name: '専門性とポジションを合わせる'})).toBeTruthy();
        expect(within(managementSection).getByText(/専門医資格と診療経験を持つ医師/)).toBeTruthy();
        expect(within(managementSection).getByText(/これは仕事の価値の優劣ではなく/)).toBeTruthy();
        expect(within(managementSection).getByRole('heading', {level: 3, name: '自分の希望する働き方と照らす'})).toBeTruthy();
        expect(within(managementSection).getByText(/ITエンジニアも、技術を深める開発職/)).toBeTruthy();
        expect(screen.getByText(/一般的な考え方を紹介するもので/)).toBeTruthy();
        expect(screen.getByRole('link', {name: '← トップへ戻る'}).getAttribute('href')).toBe('/');
    });
});
