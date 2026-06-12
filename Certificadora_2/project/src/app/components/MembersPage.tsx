import { User } from "lucide-react";

export function MembersPage() {
  const leadership = [
    {
      id: 1,
      name: "Ana Silva",
      role: "Presidente",
      image: null,
    },
    {
      id: 2,
      name: "Carlos Mendes",
      role: "Vice-Presidente",
      image: null,
    },
  ];

  const members = [
    {
      id: 3,
      name: "Beatriz Santos",
      role: "Gerente de Projetos",
      image: null,
    },
    {
      id: 4,
      name: "Diego Oliveira",
      role: "Líder de Programação",
      image: null,
    },
    {
      id: 5,
      name: "Fernanda Costa",
      role: "Líder de Mecânica",
      image: null,
    },
    {
      id: 6,
      name: "Gabriel Alves",
      role: "Líder de Eletrônica",
      image: null,
    },
    {
      id: 7,
      name: "Helena Rocha",
      role: "Designer",
      image: null,
    },
    {
      id: 8,
      name: "Igor Ferreira",
      role: "Desenvolvedor",
      image: null,
    },
    {
      id: 9,
      name: "Julia Martins",
      role: "Engenheira Mecânica",
      image: null,
    },
    {
      id: 10,
      name: "Lucas Pereira",
      role: "Engenheiro Eletrônico",
      image: null,
    },
    {
      id: 11,
      name: "Mariana Lima",
      role: "Analista de Dados",
      image: null,
    },
  ];

  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Nossa Equipe
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Conheça os membros dedicados que fazem a Overload
            acontecer.
          </p>
        </div>

        {/* Leadership - 2 cards centered */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Liderança
          </h2>
          <div className="flex justify-center gap-8 flex-wrap">
            {leadership.map((member) => (
              <div
                key={member.id}
                className="bg-gray-800 rounded-xl overflow-hidden w-64"
              >
                {/* Image */}
                <div className="h-64 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={80} className="text-gray-400" />
                  )}
                </div>
                {/* Info */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gray-400">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* General Members - 3 per row */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-12">
            Membros
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {members.map((member) => (
              <div
                key={member.id}
                className="bg-gray-800 rounded-xl overflow-hidden w-64"
              >
                {/* Image */}
                <div className="h-64 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User size={80} className="text-gray-400" />
                  )}
                </div>
                {/* Info */}
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gray-400">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}