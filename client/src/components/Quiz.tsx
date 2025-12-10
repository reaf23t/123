import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { quizQuestions, QuizQuestion } from '@/data/quizData';
import { CheckCircle2, XCircle, RotateCcw, Pause } from 'lucide-react';

interface QuizState {
  currentQuestion: number;
  answers: Record<number, string>;
  showResults: boolean;
  showExplanation: Record<number, boolean>;
  isPaused: boolean;
}

export default function Quiz() {
  const [state, setState] = useState<QuizState>({
    currentQuestion: 0,
    answers: {},
    showResults: false,
    showExplanation: {},
    isPaused: false
  });

  const currentQuestion = quizQuestions[state.currentQuestion];
  const totalQuestions = quizQuestions.length;
  const answeredQuestions = Object.keys(state.answers).length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  // Check if should show pause dialog
  const shouldShowPause = (questionIndex: number) => {
    return (questionIndex + 1) % 10 === 0 && questionIndex > 0 && !state.answers[quizQuestions[questionIndex].id];
  };

  const handleAnswer = (option: string) => {
    setState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [currentQuestion.id]: option
      },
      showExplanation: {
        ...prev.showExplanation,
        [currentQuestion.id]: true
      }
    }));
  };

  const handleNext = () => {
    if (state.currentQuestion < totalQuestions - 1) {
      const nextIndex = state.currentQuestion + 1;
      
      // Check if we need to pause (every 10 questions)
      if ((nextIndex) % 10 === 0 && nextIndex < totalQuestions) {
        setState(prev => ({
          ...prev,
          isPaused: true
        }));
      } else {
        setState(prev => ({
          ...prev,
          currentQuestion: nextIndex
        }));
      }
    } else {
      setState(prev => ({
        ...prev,
        showResults: true
      }));
    }
  };

  const handleResumePause = () => {
    setState(prev => ({
      ...prev,
      isPaused: false,
      currentQuestion: prev.currentQuestion + 1
    }));
  };

  const handlePrevious = () => {
    if (state.currentQuestion > 0) {
      setState(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion - 1,
        isPaused: false
      }));
    }
  };

  const handleRestart = () => {
    setState({
      currentQuestion: 0,
      answers: {},
      showResults: false,
      showExplanation: {},
      isPaused: false
    });
  };

  const calculateScore = () => {
    let correct = 0;
    Object.entries(state.answers).forEach(([questionId, answer]) => {
      const question = quizQuestions.find(q => q.id === parseInt(questionId));
      if (question && answer === question.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const score = calculateScore();
  const percentage = Math.round((score / totalQuestions) * 100);

  // Pause Dialog
  if (state.isPaused) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4 flex items-center justify-center">
        <Card className="p-8 max-w-md w-full">
          <div className="flex justify-center mb-6">
            <Pause className="w-16 h-16 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">Pausa</h2>
          <p className="text-center text-gray-600 mb-2">
            Você completou <span className="font-bold text-blue-600">{state.currentQuestion} de {totalQuestions}</span> questões!
          </p>
          <p className="text-center text-gray-600 mb-6">
            Deseja continuar ou descansar um pouco?
          </p>
          
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-blue-700">
              <span className="font-semibold">Progresso:</span> {Math.round((state.currentQuestion / totalQuestions) * 100)}%
            </p>
            <div className="w-full bg-blue-200 rounded-full h-2 mt-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(state.currentQuestion / totalQuestions) * 100}%` }}
              />
            </div>
          </div>

          <Button
            onClick={handleResumePause}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white mb-3"
            size="lg"
          >
            Continuar Quiz
          </Button>
          
          <Button
            onClick={() => setState(prev => ({ ...prev, showResults: true }))}
            variant="outline"
            className="w-full"
            size="lg"
          >
            Finalizar Agora
          </Button>
        </Card>
      </div>
    );
  }

  // Results Screen
  if (state.showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 text-center">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Resultado Final</h2>
            
            <div className="mb-8">
              <div className="text-6xl font-bold text-blue-600 mb-4">{percentage}%</div>
              <p className="text-2xl font-semibold text-gray-700 mb-2">
                {score} de {totalQuestions} questões corretas
              </p>
              
              {percentage >= 70 ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                  <p className="text-green-700 font-semibold">🎉 Excelente desempenho!</p>
                  <p className="text-green-600 text-sm mt-1">Você demonstrou bom conhecimento sobre eletricidade.</p>
                </div>
              ) : percentage >= 50 ? (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-4">
                  <p className="text-yellow-700 font-semibold">⚠️ Bom esforço!</p>
                  <p className="text-yellow-600 text-sm mt-1">Revise os conceitos e tente novamente.</p>
                </div>
              ) : (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
                  <p className="text-red-700 font-semibold">📚 Continue estudando!</p>
                  <p className="text-red-600 text-sm mt-1">Revise o conteúdo e tente novamente.</p>
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-700 mb-3">Resumo das Respostas:</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {quizQuestions.map((q) => {
                    const answer = state.answers[q.id];
                    const isCorrect = answer === q.correctAnswer;
                    return (
                      <div key={q.id} className="flex items-start gap-3 text-sm">
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="text-gray-700">
                            <span className="font-medium">Q{q.id}:</span> {isCorrect ? 'Correto' : 'Incorreto'}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <Button
              onClick={handleRestart}
              className="mt-8 bg-blue-600 hover:bg-blue-700 text-white w-full"
              size="lg"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Refazer Quiz
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  // Quiz Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">
              Questão {state.currentQuestion + 1} de {totalQuestions}
            </span>
            <span className="text-sm font-semibold text-gray-700">
              {answeredQuestions} respondidas
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {currentQuestion.question}
          </h2>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {Object.entries(currentQuestion.options).map(([key, value]) => {
              const isSelected = state.answers[currentQuestion.id] === key;
              const isCorrect = key === currentQuestion.correctAnswer;
              const showFeedback = state.showExplanation[currentQuestion.id];

              let bgColor = 'bg-white hover:bg-gray-50';
              let borderColor = 'border-gray-200';
              let textColor = 'text-gray-700';

              if (showFeedback) {
                if (isSelected && isCorrect) {
                  bgColor = 'bg-green-50';
                  borderColor = 'border-green-300';
                  textColor = 'text-green-700';
                } else if (isSelected && !isCorrect) {
                  bgColor = 'bg-red-50';
                  borderColor = 'border-red-300';
                  textColor = 'text-red-700';
                } else if (!isSelected && isCorrect) {
                  bgColor = 'bg-green-50';
                  borderColor = 'border-green-300';
                  textColor = 'text-green-700';
                }
              }

              return (
                <button
                  key={key}
                  onClick={() => !state.showExplanation[currentQuestion.id] && handleAnswer(key)}
                  disabled={state.showExplanation[currentQuestion.id]}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${bgColor} ${borderColor} ${textColor} disabled:cursor-default`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center font-semibold ${
                      isSelected ? 'border-current bg-current text-white' : 'border-gray-300'
                    }`}>
                      {isSelected && showFeedback && (
                        isCorrect ? '✓' : '✗'
                      )}
                    </div>
                    <span className="flex-1">{value}</span>
                    {showFeedback && isCorrect && !isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    )}
                    {showFeedback && isSelected && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    )}
                    {showFeedback && isSelected && !isCorrect && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {state.showExplanation[currentQuestion.id] && (
            <div className={`p-4 rounded-lg mb-8 ${
              state.answers[currentQuestion.id] === currentQuestion.correctAnswer
                ? 'bg-green-50 border border-green-200'
                : 'bg-blue-50 border border-blue-200'
            }`}>
              <p className={`font-semibold mb-2 ${
                state.answers[currentQuestion.id] === currentQuestion.correctAnswer
                  ? 'text-green-700'
                  : 'text-blue-700'
              }`}>
                {state.answers[currentQuestion.id] === currentQuestion.correctAnswer ? '✓ Correto!' : '💡 Explicação:'}
              </p>
              <p className={state.answers[currentQuestion.id] === currentQuestion.correctAnswer ? 'text-green-600' : 'text-blue-600'}>
                {currentQuestion.explanation}
              </p>
            </div>
          )}
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <Button
            onClick={handlePrevious}
            disabled={state.currentQuestion === 0}
            variant="outline"
            className="flex-1"
          >
            ← Anterior
          </Button>
          
          {!state.showExplanation[currentQuestion.id] ? (
            <Button
              disabled={!state.answers[currentQuestion.id]}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Responder
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              {state.currentQuestion === totalQuestions - 1 ? 'Ver Resultado' : 'Próxima →'}
            </Button>
          )}
        </div>

        {/* Skip to Results Button */}
        {answeredQuestions > 0 && (
          <Button
            onClick={() => setState(prev => ({ ...prev, showResults: true }))}
            variant="ghost"
            className="w-full mt-4 text-gray-600"
          >
            Ir para Resultado
          </Button>
        )}
      </div>
    </div>
  );
}
