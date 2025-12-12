"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Trophy, Target, Award, BookOpen, Calendar, Users, Zap } from "lucide-react"
import Link from "next/link"

export default function VendasPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-emerald-800">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center text-white mb-16">
          <Trophy className="w-20 h-20 mx-auto mb-6 text-yellow-400" />
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            Torne-se o Melhor Jogador que Você Pode Ser!
          </h1>
          <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto">
            O StrikerPro oferece um programa de treinamento individualizado para transformar seu jogo
          </p>
        </div>

        {/* Pricing Card */}
        <Card className="max-w-4xl mx-auto p-8 md:p-12 shadow-2xl mb-12">
          <div className="text-center mb-8">
            <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold mb-4">
              Oferta Especial
            </div>
            <div className="flex items-baseline justify-center gap-2 mb-2">
              <span className="text-5xl md:text-7xl font-bold text-green-600">R$ 59,90</span>
              <span className="text-2xl text-gray-600">/mês</span>
            </div>
            <p className="text-gray-600">Pago a cada 30 dias • Cancele quando quiser</p>
          </div>

          {/* Features List */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-start gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Treinamentos Especializados</h3>
                <p className="text-gray-600">Treinos focados em suas necessidades e habilidades individuais</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Competições</h3>
                <p className="text-gray-600">Participe de competições semanais e mensais com outros jogadores</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Tarefas Diárias</h3>
                <p className="text-gray-600">Realize tarefas para acumular pontos e melhorar sua performance</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Premiações</h3>
                <p className="text-gray-600">Ganhe certificados, medalhas e pontos conforme você avança</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <BookOpen className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Biblioteca Exclusiva</h3>
                <p className="text-gray-600">Acesso a vídeos de técnicas e orientações profissionais</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="bg-green-100 p-2 rounded-lg">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Diário de Treino</h3>
                <p className="text-gray-600">Acompanhe seu progresso e evolução diariamente</p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Link href="/dashboard">
            <Button 
              size="lg" 
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-xl py-6 rounded-xl shadow-xl hover:scale-105 transition-all duration-300"
            >
              Começar Agora - R$ 59,90/mês
            </Button>
          </Link>

          <p className="text-center text-sm text-gray-500 mt-4">
            Garantia de 7 dias • Suporte completo • Cancele quando quiser
          </p>
        </Card>

        {/* Training Routine Section */}
        <Card className="max-w-4xl mx-auto p-8 shadow-xl">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Rotina de Treinamentos
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">Aquecimento</h3>
                <p className="text-gray-600">15 minutos</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">Treino de Habilidades</h3>
                <p className="text-gray-600">30 minutos • Goleiro: Defesa | Meia: Passes | Atacante: Finalizações</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">Jogo Simulado</h3>
                <p className="text-gray-600">30 minutos</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">Feedback e Análise</h3>
                <p className="text-gray-600">15 minutos</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold">
                5
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">Diário de Treino</h3>
                <p className="text-gray-600">10 minutos</p>
              </div>
            </div>
          </div>

          <div className="mt-8 p-6 bg-yellow-50 border-2 border-yellow-400 rounded-xl text-center">
            <Trophy className="w-12 h-12 mx-auto mb-3 text-yellow-600" />
            <h3 className="font-bold text-xl mb-2 text-gray-800">Sistema de Pontos</h3>
            <p className="text-gray-700">
              Ganhe <span className="font-bold text-green-600">10 pontos</span> por cada treino completado!
              <br />
              Compita para ver quem acumula mais pontos mensalmente!
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}
