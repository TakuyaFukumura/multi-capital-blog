import {afterEach, beforeEach, describe, expect, it} from '@jest/globals';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import {DarkModeProvider} from '@/app/components/DarkModeProvider';
import Header from '@/app/components/Header';

describe('Header theme toggle', () => {
    beforeEach(() => {
        localStorage.clear();
        document.documentElement.dataset.theme = 'light';
    });

    afterEach(() => {
        document.documentElement.dataset.theme = 'light';
        localStorage.clear();
    });

    const renderHeader = () => render(
        <DarkModeProvider>
            <Header/>
        </DarkModeProvider>
    );

    it('switches the site to dark mode and persists the selection', () => {
        renderHeader();

        fireEvent.click(screen.getByRole('button', {name: 'ダークモードに切り替え'}));

        expect(document.documentElement.dataset.theme).toBe('dark');
        expect(localStorage.getItem('theme')).toBe('dark');
        expect(screen.getByRole('button', {name: 'ライトモードに切り替え'})).toBeTruthy();
    });

    it('restores the saved theme when the site loads', async () => {
        localStorage.setItem('theme', 'dark');
        document.documentElement.dataset.theme = 'dark';

        renderHeader();

        await waitFor(() => {
            expect(document.documentElement.dataset.theme).toBe('dark');
        });
        expect(screen.getByRole('button', {name: 'ライトモードに切り替え'})).toBeTruthy();
    });
});
