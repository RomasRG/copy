"use client";
import { ChampionshipsPage } from "./components/ChampionshipsPage";
import { HomePage } from "./components/HomePage"; // Ajuste o caminho se sua pasta 'components' estiver em outro lugar
import { RootLayout } from "./components/RootLayout";

export default function Page() {
  return (
    <RootLayout>
      <HomePage />
    </RootLayout>
  );
}
