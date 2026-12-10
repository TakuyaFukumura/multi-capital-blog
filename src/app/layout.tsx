import type {Metadata} from "next";
import "./globals.css";
import Header from "./components/Header";
import React from "react";

export const metadata: Metadata = {
    title: {
        default: "multi-capital-blog",
        template: "%s | multi-capital-blog",
    },
    description: "個人の資産形成や人的資本について考えるブログです。",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body className="antialiased">
                <Header/>
                {children}
            </body>
        </html>
    );
}
