import {describe, expect, it} from '@jest/globals';
import {render, screen} from '@testing-library/react';
import Home from '../../../src/app/page';

describe('Home', () => {
    it('複数の資本と記事一覧を紹介する', () => {
        render(<Home/>);

        expect(screen.getByRole('heading', {name: /人生を支える/})).toBeTruthy();
        expect(screen.getByRole('heading', {name: '経済資本'})).toBeTruthy();
        expect(screen.getByRole('heading', {name: '人的資本'})).toBeTruthy();
        expect(screen.getByRole('heading', {name: '社会関係資本'})).toBeTruthy();
        expect(screen.getByRole('heading', {name: '記事一覧'})).toBeTruthy();
        expect(screen.getAllByRole('link', {name: /人的資本をどう運用する/})).toHaveLength(1);
        expect(screen.getByRole('link', {name: '記事を読む'}).getAttribute('href')).toBe(
            '/articles/human-capital-investing'
        );
    });
});
