"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Trophy, Target, Award, BookOpen } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-700 to-emerald-800">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center text-white">
          <div className="mb-8">
            <Trophy className="w-20 h-20 mx-auto mb-4 text-yellow-400" />
            <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">
              StrikerPro
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-2xl">
              Descubra seu Potencial no Futebol com o StrikerPro!
            </p>
            <p className="text-lg md:text-xl mb-12 text-green-50 max-w-3xl">
              Responda a 23 perguntas e descubra como o StrikerPro pode ajudar você a se tornar um jogador de destaque no futebol!
            </p>
          </div>

          <Link href="/quiz">
            <Button 
              size="lg" 
              className="bg-yellow-400 hover:bg-yellow-500 text-green-900 font-bold text-xl px-12 py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Começar Quiz Agora
            </Button>
          </Link>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-4xl">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <Target className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-xl font-bold mb-2">Treinamento Personalizado</h3>
              <p className="text-green-50">Treinos focados nas suas necessidades individuais</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <Award className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-xl font-bold mb-2">Competições & Prêmios</h3>
              <p className="text-green-50">Ganhe pontos, medalhas e certificados</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-xl font-bold mb-2">Biblioteca Exclusiva</h3>
              <p className="text-green-50">Vídeos e técnicas dos melhores profissionais</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
