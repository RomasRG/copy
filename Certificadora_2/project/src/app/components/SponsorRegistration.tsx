import {
  CheckCircle,
  Send,
} from "lucide-react";
import { useState } from "react";

export function SponsorRegistration() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    website: "",
    interests: [] as string[],
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "Cadastro de patrocinador enviado com sucesso! Nossa equipe entrará em contato em breve.",
    );
    setFormData({
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      website: "",
      interests: [],
      message: "",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckboxChange = (interest: string) => {
    setFormData({
      ...formData,
      interests: formData.interests.includes(interest)
        ? formData.interests.filter((i) => i !== interest)
        : [...formData.interests, interest],
    });
  };


  return (
    <div className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Seja um Patrocinador
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Faça parte da nossa jornada rumo à excelência em
            robótica e ajude a formar a próxima geração de
            engenheiros.
          </p>
        </div>

        {/* Sponsors */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Nossos Patrocinadores
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Agradecemos às empresas que acreditam no nosso projeto e nos apoiam nessa jornada.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-750 transition-colors">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">TC</span>
              </div>
              <h3 className="text-xl font-bold mb-2">TechCorp Brasil</h3>
              <p className="text-gray-400 text-sm">
                Empresa líder em desenvolvimento de software e soluções tecnológicas para empresas.
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-750 transition-colors">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">RS</span>
              </div>
              <h3 className="text-xl font-bold mb-2">RoboSolutions</h3>
              <p className="text-gray-400 text-sm">
                Especializada em automação industrial e sistemas robóticos avançados.
              </p>
            </div>

            <div className="bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-750 transition-colors">
              <div className="w-24 h-24 bg-gradient-to-br from-green-600 to-green-800 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold">IE</span>
              </div>
              <h3 className="text-xl font-bold mb-2">InnovaEngenharia</h3>
              <p className="text-gray-400 text-sm">
                Consultoria em engenharia mecânica e desenvolvimento de projetos inovadores.
              </p>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mb-16 bg-gray-800 rounded-xl p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Vantagens de Patrocinar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <CheckCircle size={24} className="text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Visibilidade da Marca</h3>
                <p className="text-gray-400 text-sm">
                  Logo da empresa em uniformes, robôs, site e redes sociais.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle size={24} className="text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Exposição em Eventos</h3>
                <p className="text-gray-400 text-sm">
                  Presença da marca em competições nacionais e internacionais de robótica.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle size={24} className="text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Responsabilidade Social</h3>
                <p className="text-gray-400 text-sm">
                  Investimento em educação e formação da próxima geração de engenheiros e cientistas.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle size={24} className="text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Networking e Talentos</h3>
                <p className="text-gray-400 text-sm">
                  Acesso direto a jovens talentos em engenharia, programação e design para recrutamento.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle size={24} className="text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Conteúdo de Marketing</h3>
                <p className="text-gray-400 text-sm">
                  Material exclusivo para divulgação e storytelling da parceria em canais próprios.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <CheckCircle size={24} className="text-blue-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold mb-2">Relatórios de Impacto</h3>
                <p className="text-gray-400 text-sm">
                  Acompanhamento transparente do uso dos recursos e resultados alcançados.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section className="max-w-3xl mx-auto">
          <div className="bg-gray-800 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-6">
              Cadastro de Patrocinador
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="companyName"
                    className="block text-sm font-medium mb-2"
                  >
                    Nome da Empresa *
                  </label>
                  <input
                    type="text"
                    id="companyName"
                    name="companyName"
                    required
                    value={formData.companyName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
                    placeholder="Sua Empresa Ltda"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-sm font-medium mb-2"
                  >
                    Nome do Contato *
                  </label>
                  <input
                    type="text"
                    id="contactName"
                    name="contactName"
                    required
                    value={formData.contactName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
                    placeholder="João Silva"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email Corporativo *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
                    placeholder="contato@empresa.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium mb-2"
                  >
                    Telefone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
                    placeholder="(11) 98765-4321"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="website"
                  className="block text-sm font-medium mb-2"
                >
                  Website da Empresa (caso houver)
                </label>
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
                  placeholder="https://www.empresa.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Áreas de Interesse
                </label>
                <div className="space-y-2">
                  {[
                    "Visibilidade de marca",
                    "Recrutamento de talentos",
                    "Responsabilidade social",
                    "Inovação tecnológica",
                    "Networking",
                  ].map((interest) => (
                    <label
                      key={interest}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={formData.interests.includes(
                          interest,
                        )}
                        onChange={() =>
                          handleCheckboxChange(interest)
                        }
                        className="w-4 h-4 bg-gray-900 border-gray-700 rounded focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="text-gray-300">
                        {interest}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Mensagem Adicional
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors resize-none"
                  placeholder="Conte-nos mais sobre seus objetivos e expectativas..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
              >
                Enviar Cadastro
                <Send size={20} />
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}