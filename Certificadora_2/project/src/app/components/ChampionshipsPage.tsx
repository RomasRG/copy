import { Calendar, MapPin, Trophy, Users } from "lucide-react";

export function ChampionshipsPage() {
  const upcomingEvents = [
    {
      id: 1,
      title: "Campeonato Nacional de Robótica 2026",
      date: "15-17 de Junho, 2026",
      location: "São Paulo, SP",
      category: "Múltiplas Categorias",
      status: "Inscrições Abertas",
    },
    {
      id: 2,
      title: "RoboCup International",
      date: "20-25 de Agosto, 2026",
      location: "Tóquio, Japão",
      category: "Autônomo",
      status: "Classificatórias",
    },
    {
      id: 3,
      title: "Battle Bots Brazil",
      date: "10-12 de Setembro, 2026",
      location: "Rio de Janeiro, RJ",
      category: "Combate",
      status: "Confirmado",
    },
  ];

  const news = [
    {
      id: 1,
      title: "RoboTeam conquista 1º lugar no Campeonato Estadual",
      date: "15 de Abril, 2026",
      excerpt: "Com o robô Titan X-1, nossa equipe dominou a categoria de combate e trouxe mais um troféu para casa.",
      image: "bg-gradient-to-br from-yellow-600 to-orange-600",
    },
    {
      id: 2,
      title: "Novo patrocinador se junta à equipe",
      date: "02 de Abril, 2026",
      excerpt: "TechCorp Brasil se torna nosso mais novo patrocinador, investindo em tecnologia e desenvolvimento.",
      image: "bg-gradient-to-br from-blue-600 to-purple-600",
    },
    {
      id: 3,
      title: "Navigator AI recebe prêmio de inovação",
      date: "28 de Março, 2026",
      excerpt: "Nosso robô autônomo foi reconhecido pela implementação de IA avançada em competições de robótica.",
      image: "bg-gradient-to-br from-green-600 to-teal-600",
    },
    {
      id: 4,
      title: "Equipe se prepara para RoboCup Internacional",
      date: "20 de Março, 2026",
      excerpt: "Treinos intensivos e melhorias no Navigator AI para representar o Brasil no Japão.",
      image: "bg-gradient-to-br from-red-600 to-pink-600",
    },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Campeonatos e Notícias</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Acompanhe nossas próximas competições e fique por dentro das últimas novidades da equipe.
          </p>
        </div>

        {/* Upcoming Championships */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
            <Calendar className="text-blue-500" />
            Próximos Campeonatos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="bg-gray-800 rounded-xl p-6 hover:bg-gray-750 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <span className="px-3 py-1 bg-blue-600 rounded-full text-sm">
                    {event.status}
                  </span>
                  <Trophy size={20} className="text-yellow-500" />
                </div>

                <h3 className="text-xl font-bold mb-3">{event.title}</h3>

                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex items-start gap-2">
                    <Calendar size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Users size={16} className="mt-0.5 flex-shrink-0" />
                    <span>{event.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* News Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Últimas Notícias</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news.map((article) => (
              <div key={article.id} className="bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-750 transition-colors">
                <div className={`h-48 ${article.image} flex items-center justify-center`}>
                  <div className="text-6xl font-bold text-white/10">NEWS</div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-400 mb-2">{article.date}</div>
                  <h3 className="text-xl font-bold mb-3">{article.title}</h3>
                  <p className="text-gray-400">{article.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
