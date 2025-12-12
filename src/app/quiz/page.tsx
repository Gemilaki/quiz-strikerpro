"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"

const questions = [
  { id: 1, question: "Qual é sua idade?", type: "number" },
  { id: 2, question: "Você já praticou futebol antes?", type: "radio", options: ["Sim", "Não"] },
  { id: 3, question: "Qual posição você mais gosta de jogar?", type: "radio", options: ["Goleiro", "Zagueiro", "Lateral", "Meia", "Atacante"] },
  { id: 4, question: "Quantas vezes por semana você treina atualmente?", type: "radio", options: ["0-1 vez", "2-3 vezes", "4-5 vezes", "Mais de 5 vezes"] },
  { id: 5, question: "Qual é o seu maior objetivo no futebol?", type: "radio", options: ["Jogar profissionalmente", "Melhorar habilidades", "Diversão e saúde", "Competir em torneios"] },
  { id: 6, question: "Você prefere treinar sozinho ou em grupo?", type: "radio", options: ["Sozinho", "Em grupo", "Ambos"] },
  { id: 7, question: "Qual é a sua habilidade mais forte?", type: "radio", options: ["Velocidade", "Técnica", "Força física", "Visão de jogo", "Finalização"] },
  { id: 8, question: "O que você gostaria de melhorar?", type: "radio", options: ["Condicionamento físico", "Técnica individual", "Trabalho em equipe", "Mentalidade competitiva"] },
  { id: 9, question: "Você já participou de competições?", type: "radio", options: ["Sim", "Não"] },
  { id: 10, question: "Qual é a sua maior dificuldade ao jogar futebol?", type: "radio", options: ["Resistência física", "Técnica", "Confiança", "Tática"] },
  { id: 11, question: "Você tem um parceiro de treino?", type: "radio", options: ["Sim", "Não"] },
  { id: 12, question: "Com que frequência você assiste a jogos de futebol?", type: "radio", options: ["Diariamente", "Semanalmente", "Mensalmente", "Raramente"] },
  { id: 13, question: "Você já utilizou aplicativos ou plataformas de treinamento?", type: "radio", options: ["Sim", "Não"] },
  { id: 14, question: "Quais recursos você procura em um programa de treinamento?", type: "radio", options: ["Vídeos instrutivos", "Planos personalizados", "Acompanhamento de progresso", "Competições"] },
  { id: 15, question: "Qual é o seu nível de condicionamento físico?", type: "radio", options: ["Iniciante", "Intermediário", "Avançado", "Profissional"] },
  { id: 16, question: "Você tem acesso a um campo de futebol para treinar?", type: "radio", options: ["Sim", "Não"] },
  { id: 17, question: "Qual é a sua motivação principal para treinar?", type: "radio", options: ["Carreira profissional", "Saúde e bem-estar", "Competição", "Diversão"] },
  { id: 18, question: "Você se sente confortável em técnicas individuais?", type: "radio", options: ["Sim", "Não", "Às vezes"] },
  { id: 19, question: "Qual é seu orçamento mensal para treinamento?", type: "radio", options: ["Até R$ 50", "R$ 50-100", "R$ 100-200", "Acima de R$ 200"] },
  { id: 20, question: "Você gostaria de competir com outros usuários do StrikerPro?", type: "radio", options: ["Sim", "Não"] },
  { id: 21, question: "Qual é a sua expectativa de ganho de pontos?", type: "radio", options: ["Baixa", "Média", "Alta", "Muito alta"] },
  { id: 22, question: "Você estaria disposto a compartilhar seu progresso?", type: "radio", options: ["Sim", "Não"] },
  { id: 23, question: "Você gostaria de receber premiações por seus treinos?", type: "radio", options: ["Sim", "Não"] },
]

export default function QuizPage() {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})

  const progress = ((currentQuestion + 1) / questions.length) * 100

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      // Quiz completo - redirecionar para página de vendas
      router.push("/vendas")
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const currentQ = questions[currentQuestion]
  const hasAnswer = answers[currentQ.id] !== undefined

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 py-8 px-4">
      <div className="container mx-auto max-w-3xl">
        <Card className="p-8 shadow-2xl">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                Pergunta {currentQuestion + 1} de {questions.length}
              </span>
              <span className="text-sm font-medium text-green-600">
                {Math.round(progress)}%
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Question */}
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
              {currentQ.question}
            </h2>

            {currentQ.type === "number" && (
              <Input
                type="number"
                placeholder="Digite sua idade"
                value={answers[currentQ.id] || ""}
                onChange={(e) => handleAnswer(e.target.value)}
                className="text-lg p-6"
              />
            )}

            {currentQ.type === "radio" && currentQ.options && (
              <RadioGroup
                value={answers[currentQ.id] || ""}
                onValueChange={handleAnswer}
                className="space-y-3"
              >
                {currentQ.options.map((option) => (
                  <div
                    key={option}
                    className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all cursor-pointer"
                  >
                    <RadioGroupItem value={option} id={option} />
                    <Label
                      htmlFor={option}
                      className="flex-1 cursor-pointer text-lg"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between gap-4">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Anterior
            </Button>

            <Button
              onClick={handleNext}
              disabled={!hasAnswer}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
            >
              {currentQuestion === questions.length - 1 ? "Finalizar" : "Próxima"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
