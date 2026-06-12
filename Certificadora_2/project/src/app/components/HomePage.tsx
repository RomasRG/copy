import Link from 'next/link';
import { Trophy, Users, Cog, ArrowRight } from "lucide-react";

export function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-gray-900 to-purple-900 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Overload
            </h1>
            <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Equipe de robótica competitiva dedicada à
              inovação, engenharia e excelência em competições
              nacionais e internacionais
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/robos"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors inline-flex items-center justify-center gap-2"
              >
                Conheça nossos Robôs
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/cadastro-patrocinador"
                className="px-8 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg font-semibold transition-colors"
              >
                Seja Patrocinador
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-blue-500 mb-2">
                15+
              </div>
              <div className="text-gray-400">Competições</div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-purple-500 mb-2">
                8
              </div>
              <div className="text-gray-400">
                Troféus Conquistados
              </div>
            </div>
            <div>
              <div className="text-4xl sm:text-5xl font-bold text-blue-500 mb-2">
                30+
              </div>
              <div className="text-gray-400">
                Membros Ativos
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Por que a Overload?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-xl p-8 hover:bg-gray-750 transition-colors">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Cog size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">
                Inovação Tecnológica
              </h3>
              <p className="text-gray-400">
                Utilizamos as tecnologias mais avançadas em
                robótica, IA e automação para criar soluções
                inovadoras.
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 hover:bg-gray-750 transition-colors">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Trophy size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">
                Competitividade
              </h3>
              <p className="text-gray-400">
                Competimos em campeonatos nacionais e
                internacionais, sempre buscando a excelência e o
                primeiro lugar.
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 hover:bg-gray-750 transition-colors">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">
                Trabalho em Equipe
              </h3>
              <p className="text-gray-400">
                Nossa força está na colaboração entre
                engenheiros, programadores e designers
                apaixonados por robótica.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}