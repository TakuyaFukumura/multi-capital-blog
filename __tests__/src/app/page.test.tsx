import {describe, expect, it} from '@jest/globals';
import {render, screen} from '@testing-library/react';
import Home from '../../../src/app/page';

describe('Home', () => {
    it('ブログの紹介と記事一覧を表示する', () => {
        render(<Home/>);

        expect(screen.getByRole('heading', {name: /人的資本と金融資産を/})).toBeTruthy();
        expect(screen.getByRole('heading', {name: '記事一覧'})).toBeTruthy();
        expect(screen.getAllByRole('link', {name: /人的資本をどう運用する/})).toHaveLength(1);
        expect(screen.getByRole('link', {name: '記事を読む'}).getAttribute('href')).toBe(
            '/articles/human-capital-investing'
        );
    });
});
