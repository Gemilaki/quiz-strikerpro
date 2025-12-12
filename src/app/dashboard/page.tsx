"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  Trophy, 
  Target, 
  Calendar, 
  BookOpen, 
  User, 
  Award,
  TrendingUp,
  CheckCircle2,
  Clock
} from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  const [points, setPoints] = useState(120)
  const weeklyGoal = 4
  const completedTrainings = 3

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-8 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard StrikerPro</h1>
              <p className="text-green-100">Bem-vindo de volta, Atleta!</p>
            </div>
            <div className="text-center">
              <Trophy className="w-12 h-12 mx-auto mb-2 text-yellow-400" />
              <div className="text-2xl font-bold">{points}</div>
              <div className="text-sm text-green-100">Pontos</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="perfil" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-2">
            <TabsTrigger value="perfil" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              Perfil
            </TabsTrigger>
            <TabsTrigger value="metas" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              Metas
            </TabsTrigger>
            <TabsTrigger value="diario" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Diário
            </TabsTrigger>
            <TabsTrigger value="biblioteca" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Biblioteca
            </TabsTrigger>
          </TabsList>

          {/* Perfil Tab */}
          <TabsContent value="perfil" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <User className="w-6 h-6 text-green-600" />
                Informações Pessoais
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-gray-600">Nome</label>
                  <p className="text-lg font-semibold">João Silva</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Idade</label>
                  <p className="text-lg font-semibold">22 anos</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Posição</label>
                  <p className="text-lg font-semibold">Atacante</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Nível</label>
                  <p className="text-lg font-semibold">Intermediário</p>
                </div>
              </div>

              <div className="mt-6">
                <label className="text-sm font-medium text-gray-600 mb-2 block">Objetivo Principal</label>
                <p className="text-lg">Melhorar habilidades técnicas e participar de competições locais</p>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-green-600" />
                Estatísticas
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600">{points}</div>
                  <div className="text-sm text-gray-600">Pontos Totais</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600">12</div>
                  <div className="text-sm text-gray-600">Treinos/Mês</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-3xl font-bold text-yellow-600">3</div>
                  <div className="text-sm text-gray-600">Medalhas</div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600">7º</div>
                  <div className="text-sm text-gray-600">Ranking</div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Metas Tab */}
          <TabsContent value="metas" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Target className="w-6 h-6 text-green-600" />
                Metas de Treinamento
              </h2>

              {/* Meta Diária */}
              <div className="mb-6 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg">Meta Diária</h3>
                  <span className="text-sm text-gray-600">Hoje</span>
                </div>
                <p className="text-gray-700 mb-3">Completar 1 sessão de treino</p>
                <div className="flex items-center gap-3">
                  <Progress value={100} className="flex-1" />
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
              </div>

              {/* Meta Semanal */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg">Meta Semanal</h3>
                  <span className="text-sm text-gray-600">{completedTrainings}/{weeklyGoal} treinos</span>
                </div>
                <p className="text-gray-700 mb-3">Treinar 4 vezes na semana</p>
                <Progress value={(completedTrainings / weeklyGoal) * 100} className="mb-2" />
                <p className="text-sm text-gray-600">Faltam {weeklyGoal - completedTrainings} treinos para completar</p>
              </div>

              {/* Meta Mensal */}
              <div className="mb-6 p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg">Meta Mensal</h3>
                  <span className="text-sm text-gray-600">12/16 treinos</span>
                </div>
                <p className="text-gray-700 mb-3">Completar 16 sessões de treinamento</p>
                <Progress value={75} className="mb-2" />
                <p className="text-sm text-gray-600">Você está 75% perto de completar sua meta!</p>
              </div>

              {/* Meta Anual */}
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg">Meta Anual</h3>
                  <span className="text-sm text-gray-600">1/3 competições</span>
                </div>
                <p className="text-gray-700 mb-3">Participar de 3 competições</p>
                <Progress value={33} className="mb-2" />
                <p className="text-sm text-gray-600">Continue treinando para participar de mais competições!</p>
              </div>
            </Card>
          </TabsContent>

          {/* Diário Tab */}
          <TabsContent value="diario" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-green-600" />
                Diário de Treino
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Como você acha que foi o treino?
                  </label>
                  <textarea 
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Descreva como foi seu treino hoje..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    No que você acha que deve melhorar no próximo treino?
                  </label>
                  <textarea 
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Áreas para melhorar..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    No que você mais sentiu dificuldade no treino de hoje?
                  </label>
                  <textarea 
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Dificuldades encontradas..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Que nota você dá para o treino de hoje? (1 a 10)
                  </label>
                  <input 
                    type="number" 
                    min="1" 
                    max="10"
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Digite uma nota de 1 a 10"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    O que você aprendeu no treino hoje?
                  </label>
                  <textarea 
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Aprendizados do dia..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Como você se sente fisicamente após o treino?
                  </label>
                  <textarea 
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    rows={3}
                    placeholder="Condição física..."
                  />
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-6">
                  Salvar Diário
                </Button>
              </div>
            </Card>

            {/* Histórico de Treinos */}
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Histórico de Treinos</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold">Treino de Finalização</p>
                    <p className="text-sm text-gray-600">Hoje • Nota: 8/10</p>
                  </div>
                  <Award className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold">Treino de Passes</p>
                    <p className="text-sm text-gray-600">Ontem • Nota: 9/10</p>
                  </div>
                  <Award className="w-5 h-5 text-yellow-500" />
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <div className="flex-1">
                    <p className="font-semibold">Treino de Condicionamento</p>
                    <p className="text-sm text-gray-600">2 dias atrás • Nota: 7/10</p>
                  </div>
                  <Award className="w-5 h-5 text-yellow-500" />
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Biblioteca Tab */}
          <TabsContent value="biblioteca" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-green-600" />
                Biblioteca de Conteúdos
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Categoria: Técnicas */}
                <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-green-600 text-white p-4">
                    <h3 className="font-bold text-lg">Técnicas de Finalização</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 mb-4">Aprenda as melhores técnicas para finalizar com precisão</p>
                    <Button variant="outline" className="w-full">
                      Assistir Vídeos
                    </Button>
                  </div>
                </div>

                {/* Categoria: Passes */}
                <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-blue-600 text-white p-4">
                    <h3 className="font-bold text-lg">Passes Longos</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 mb-4">Domine a arte dos passes de longa distância</p>
                    <Button variant="outline" className="w-full">
                      Assistir Vídeos
                    </Button>
                  </div>
                </div>

                {/* Categoria: Defesa */}
                <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-yellow-600 text-white p-4">
                    <h3 className="font-bold text-lg">Técnicas de Defesa</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 mb-4">Aprimore suas habilidades defensivas</p>
                    <Button variant="outline" className="w-full">
                      Assistir Vídeos
                    </Button>
                  </div>
                </div>

                {/* Categoria: Condicionamento */}
                <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-purple-600 text-white p-4">
                    <h3 className="font-bold text-lg">Condicionamento Físico</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 mb-4">Exercícios para melhorar sua resistência</p>
                    <Button variant="outline" className="w-full">
                      Assistir Vídeos
                    </Button>
                  </div>
                </div>

                {/* Categoria: Táticas */}
                <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-red-600 text-white p-4">
                    <h3 className="font-bold text-lg">Táticas de Jogo</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 mb-4">Entenda as melhores estratégias táticas</p>
                    <Button variant="outline" className="w-full">
                      Assistir Vídeos
                    </Button>
                  </div>
                </div>

                {/* Categoria: Mental */}
                <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-indigo-600 text-white p-4">
                    <h3 className="font-bold text-lg">Preparação Mental</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-600 mb-4">Fortaleça sua mentalidade competitiva</p>
                    <Button variant="outline" className="w-full">
                      Assistir Vídeos
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
