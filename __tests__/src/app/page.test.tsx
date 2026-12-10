import {describe, expect, it} from '@jest/globals';
import {render, screen} from '@testing-library/react';
import Home from '../../../src/app/page';

describe('Home', () => {
    it('資本を広い視点で紹介し、記事一覧を表示する', () => {
        render(<Home/>);

        expect(screen.getByRole('heading', {name: /資本のかたちを/})).toBeTruthy();
        expect(screen.getByText(/ひとつの物差しでは測れません/)).toBeTruthy();
        expect(screen.getByRole('heading', {name: '記事一覧'})).toBeTruthy();
        expect(screen.getAllByRole('link', {name: '人的資本の運用について（個人版）'})).toHaveLength(1);
        expect(screen.getByRole('link', {name: '記事を読む'}).getAttribute('href')).toBe(
            '/articles/human-capital-investing'
        );
    });
});
