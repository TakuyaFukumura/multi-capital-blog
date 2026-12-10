import type {Metadata} from "next";
import "./globals.css";
import Header from "./components/Header";
import {DarkModeProvider} from "./components/DarkModeProvider";
import React from "react";

export const metadata: Metadata = {
    title: {
        default: "multi-capital-blog",
        template: "%s | multi-capital-blog",
    },
    description: "経済資本・人的資本・社会関係資本など、人生を支える複数の資本を多角的に考察するブログです。",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja" data-theme="light" suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
                    }}
                />
            </head>
            <body className="bg-slate-50 text-slate-950 antialiased transition-colors dark:bg-slate-950 dark:text-slate-100">
                <DarkModeProvider>
                    <Header/>
                    {children}
                </DarkModeProvider>
            </body>
        </html>
    );
}
