import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { contentSections } from '@/data/quizData';
import Quiz from '@/components/Quiz';
import { BookOpen, Zap, ArrowRight } from 'lucide-react';

type PageState = 'home' | 'content' | 'quiz';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<PageState>('home');
  const [selectedSection, setSelectedSection] = useState(0);

  if (currentPage === 'quiz') {
    return (
      <div>
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-4 sticky top-0 z-10 shadow-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <h1 className="text-2xl font-bold">Eletricidade - Quiz</h1>
            <Button
              onClick={() => setCurrentPage('home')}
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              ← Voltar
            </Button>
          </div>
        </div>
        <Quiz />
      </div>
    );
  }

  if (currentPage === 'content') {
    const section = contentSections[selectedSection];
    
    return (
      <div>
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-6 px-4 sticky top-0 z-10 shadow-md">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <h1 className="text-2xl font-bold">Eletricidade - Conteúdo</h1>
            <Button
              onClick={() => setCurrentPage('home')}
              variant="ghost"
              className="text-white hover:bg-white/20"
            >
              ← Voltar
            </Button>
          </div>
        </div>

        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Sidebar - Sections List */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h3 className="font-bold text-gray-800 mb-4">Aulas</h3>
                <div className="space-y-2">
                  {contentSections.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSection(idx)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        selectedSection === idx
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                      }`}
                    >
                      <span className="text-sm font-medium">{s.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <Card className="p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">{section.title}</h2>
                
                <div className="prose prose-sm max-w-none text-gray-700">
                  <div dangerouslySetInnerHTML={{ __html: section.content }} />
                </div>

                {/* Navigation */}
                <div className="flex gap-4 mt-8 pt-6 border-t border-gray-200">
                  <Button
                    onClick={() => setSelectedSection(Math.max(0, selectedSection - 1))}
                    disabled={selectedSection === 0}
                    variant="outline"
                  >
                    ← Aula Anterior
                  </Button>
                  <Button
                    onClick={() => setSelectedSection(Math.min(contentSections.length - 1, selectedSection + 1))}
                    disabled={selectedSection === contentSections.length - 1}
                    variant="outline"
                  >
                    Próxima Aula →
                  </Button>
                </div>

                {/* Quiz CTA */}
                {selectedSection === contentSections.length - 1 && (
                  <Button
                    onClick={() => setCurrentPage('quiz')}
                    className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-6 text-lg"
                  >
                    <Zap className="w-5 h-5 mr-2" />
                    Fazer o Quiz
                  </Button>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Home Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Zap className="w-16 h-16" />
          </div>
          <h1 className="text-5xl font-bold mb-4">Eletricidade</h1>
          <p className="text-xl text-blue-100">CNC - 4º Bimestre</p>
          <p className="text-blue-100 mt-4 max-w-2xl mx-auto">
            Aprenda sobre energia, carga elétrica, eletrização e muito mais. 
            Estude o conteúdo e teste seus conhecimentos com nosso quiz interativo.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto py-16 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Content Card */}
          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-blue-100 p-4 rounded-lg">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Conteúdo</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Explore 7 aulas completas sobre eletricidade, desde conceitos básicos de energia até eletrização por indução.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span className="text-gray-700">Conceitos fundamentais de energia</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span className="text-gray-700">Estrutura do átomo e carga elétrica</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span className="text-gray-700">Três tipos de eletrização</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 font-bold">✓</span>
                <span className="text-gray-700">Cálculos de carga elétrica</span>
              </div>
            </div>
            <Button
              onClick={() => setCurrentPage('content')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              size="lg"
            >
              Estudar Conteúdo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>

          {/* Quiz Card */}
          <Card className="p-8 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-purple-100 p-4 rounded-lg">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Quiz</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Teste seus conhecimentos com 36 questões de múltipla escolha baseadas na prova bimestral.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-bold">✓</span>
                <span className="text-gray-700">36 questões da prova</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-bold">✓</span>
                <span className="text-gray-700">Feedback imediato</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-bold">✓</span>
                <span className="text-gray-700">Explicações detalhadas</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-bold">✓</span>
                <span className="text-gray-700">Cálculo de pontuação</span>
              </div>
            </div>
            <Button
              onClick={() => setCurrentPage('quiz')}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              size="lg"
            >
              Fazer Quiz
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>
        </div>

        {/* Topics Overview */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Tópicos Abordados</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Conceitos Básicos</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Energia e seus tipos</li>
                <li>• Fontes renováveis e não renováveis</li>
                <li>• Estrutura do átomo</li>
                <li>• Prótons, nêutrons e elétrons</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Eletricidade</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Carga elétrica</li>
                <li>• Lei de Du Fay</li>
                <li>• Eletrização por atrito</li>
                <li>• Eletrização por contato</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Eletrização</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Eletrização por indução</li>
                <li>• Quantidade de carga (Q = N × e)</li>
                <li>• Carga elementar</li>
                <li>• Cálculos de carga elétrica</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Aplicações</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Exemplos práticos</li>
                <li>• Exercícios resolvidos</li>
                <li>• Questões de prova</li>
                <li>• Interpretação de conceitos</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>

      {/* Footer */}
      <div className="bg-gray-800 text-gray-300 py-8 px-4 mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <p>© 2024 Eletricidade - Quiz. Conteúdo baseado em anotações do caderno CNC - 4º Bimestre</p>
        </div>
      </div>
    </div>
  );
}
