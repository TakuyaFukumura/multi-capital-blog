import {describe, expect, it} from '@jest/globals';
import {render, screen} from '@testing-library/react';
import HumanCapitalInvestingArticle, {metadata} from '../../../../../src/app/articles/human-capital-investing/page';

describe('HumanCapitalInvestingArticle', () => {
    it('記事本文と一般情報であることの注意書きを表示する', () => {
        render(<HumanCapitalInvestingArticle/>);

        expect(metadata.title).toBe('人的資本の運用について（個人版）');
        expect(screen.getByRole('heading', {level: 1, name: '人的資本の運用について（個人版）'})).toBeTruthy();
        expect(screen.getByRole('heading', {level: 2, name: '人的資本とはなにか？'})).toBeTruthy();
        expect(screen.getByText(/人生を通じて蓄積される知識・技能・健康/)).toBeTruthy();
        expect(
            screen.getByRole('link', {name: 'World Bank Human Capital Data Portal, “About”'}).getAttribute('href')
        ).toBe('https://humancapital.worldbank.org/en/about');
        expect(screen.getByRole('heading', {name: '人的資本は「稼ぐ力」の土台'})).toBeTruthy();
        expect(screen.getByRole('heading', {name: '金融資産との組み合わせを考える'})).toBeTruthy();
        expect(screen.getByText(/一般的な考え方を紹介するもので/)).toBeTruthy();
        expect(screen.getByRole('link', {name: '← トップへ戻る'}).getAttribute('href')).toBe('/');
    });
});
