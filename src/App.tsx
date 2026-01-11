import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  CheckCircle2,
  XCircle,
  Clock,
  Users,
  TrendingUp,
  Shield,
  Star,
  AlertCircle,
  Zap,
  Target,
  Award,
  DollarSign,
  Eye
} from 'lucide-react'

function App() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 47,
    minutes: 59,
    seconds: 58
  })
  const [viewersCount] = useState(39)
  const [copiesLeft] = useState(9)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const scrollToCTA = () => {
    document.getElementById('cta-final')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Fixed Header com Urgência - TIMER VERMELHO */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-red-700 via-red-600 to-red-700 text-white py-3 px-4 shadow-2xl border-b-4 border-red-900">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 animate-pulse text-yellow-300" />
            <span className="font-bold text-sm sm:text-base">⏰ OFERTA EXPIRA EM:</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-2">
              <div className="bg-black/50 px-3 py-2 rounded-lg shadow-xl border-2 border-white/20">
                <span className="text-2xl font-black">{String(timeLeft.hours).padStart(2, '0')}</span>
              </div>
              <span className="text-2xl font-black">:</span>
              <div className="bg-black/50 px-3 py-2 rounded-lg shadow-xl border-2 border-white/20">
                <span className="text-2xl font-black">{String(timeLeft.minutes).padStart(2, '0')}</span>
              </div>
              <span className="text-2xl font-black">:</span>
              <div className="bg-black/50 px-3 py-2 rounded-lg shadow-xl border-2 border-white/20">
                <span className="text-2xl font-black">{String(timeLeft.seconds).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-24 pb-12 sm:pt-28 sm:pb-20">
        <div className="text-center space-y-6">
          <Badge variant="destructive" className="text-sm sm:text-base px-4 py-2 animate-pulse">
            ⚠️ ATENCIÓN: Si aplicas en Indeed/LinkedIn, estás perdiendo tu tiempo
          </Badge>

          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black text-white leading-tight">
            De Limpieza a Corporate:<br />
            <span className="text-yellow-400">Tu Primer Trabajo de Oficina</span><br />
            en USA en 21 Días
          </h1>

          <p className="text-lg sm:text-2xl text-slate-300 max-w-3xl mx-auto">
            (Sin Experiencia Americana)
          </p>

          <div className="bg-yellow-500/10 border-2 border-yellow-500 rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-yellow-400 font-bold text-lg sm:text-xl">
              🔥 HECHO: 78% de los trabajos NUNCA se publican online
            </p>
          </div>

          <Button
            onClick={scrollToCTA}
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white text-xl px-8 py-6 h-auto rounded-full shadow-2xl hover:scale-105 transition-transform animate-pulse"
          >
            🔥 QUIERO MI TRABAJO DE $65K+ AHORA
          </Button>

          <p className="text-red-400 font-semibold">
            Solo quedan {copiesLeft} copias con descuento
          </p>

          {/* PROVA SOCIAL: Contador grande */}
          <div className="bg-green-950/30 border-2 border-green-600 rounded-lg p-6 max-w-2xl mx-auto">
            <div className="text-center space-y-2">
              <Users className="w-12 h-12 text-green-400 mx-auto" />
              <p className="text-5xl font-black text-green-400">1.247</p>
              <p className="text-xl text-white font-bold">Latinos ya consiguieron emprego de oficina</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-slate-400">
            <Eye className="w-5 h-5" />
            <span>{viewersCount} personas viendo esta página ahora</span>
          </div>

          {/* ESCASSEZ: Barra de progresso */}
          <div className="max-w-2xl mx-auto space-y-3">
            <div className="bg-slate-800 rounded-full h-6 overflow-hidden border-2 border-red-500">
              <div className="bg-gradient-to-r from-red-600 to-red-500 h-full flex items-center justify-center" style={{width: '82%'}}>
                <span className="text-white text-sm font-bold">82% VENDIDO</span>
              </div>
            </div>
            <p className="text-red-400 font-bold text-center">⚠️ Quedan solo 9 copias a este precio</p>
          </div>
        </div>
      </section>

      {/* Problema - Dolor */}
      <section className="bg-slate-900/50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            Lee esto si estás <span className="text-red-500">HARTO</span> de:
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              'Limpiar casas cuando tienes diploma universitario',
              'Trabajar construction cuando deberías estar en oficina',
              'Ganar $15/hora cuando vales $35+',
              'Que te ignoren por tu "falta de experiencia americana"'
            ].map((item, idx) => (
              <Card key={idx} className="bg-red-950/20 border-red-900">
                <CardContent className="pt-6">
                  <XCircle className="w-12 h-12 text-red-500 mb-4 mx-auto" />
                  <p className="text-white text-center">{item}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Historia de Éxito Principal */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-br from-blue-900/80 to-indigo-900/80 border-blue-600 max-w-4xl mx-auto shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl text-white text-center">
              La verdad que nadie te dice:
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-white">
            <div className="space-y-4 text-lg">
              <p className="font-semibold text-yellow-400">
                María llegó de Venezuela. Administradora. 2 años limpiando casas.
              </p>
              <p>300+ aplicaciones en Indeed = <span className="text-red-500 font-bold">0 respuestas</span>.</p>
              <p className="text-2xl font-bold text-green-400">
                Hasta que descubrió el "Backdoor Protocol".
              </p>

              <div className="space-y-2 pl-4 border-l-4 border-green-500">
                <p>📅 18 días después: Primera entrevista.</p>
                <p>✅ Día 21: Oferta de $62,000/año.</p>
                <p>🏆 Hoy: Coordinadora bilingüe en Fortune 500.</p>
              </div>

              <blockquote className="text-2xl font-bold text-center italic border-t border-b border-green-700 py-6 my-6">
                "Finalmente uso mi título. Finalmente respeto."
              </blockquote>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* El Secreto */}
      <section className="bg-slate-950 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl sm:text-5xl font-black text-yellow-400">
              El Secreto: El Mercado Invisible de Trabajos
            </h2>

            <div className="bg-yellow-500/10 border-4 border-yellow-500 rounded-lg p-8 space-y-4">
              <p className="text-2xl sm:text-3xl font-bold text-white">
                HECHO: 78% de trabajos corporativos NUNCA aparecen online.
              </p>

              <p className="text-xl text-slate-300">
                Los managers contratan por "Backdoor Hiring" - referencias directas, emails estratégicos, LinkedIn oculto.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 pt-6">
              <Card className="bg-red-950/30 border-red-800">
                <CardContent className="pt-6 text-center">
                  <p className="text-6xl font-bold text-red-500 mb-2">97%</p>
                  <p className="text-white text-lg">de latinos pelean por el 22% visible</p>
                </CardContent>
              </Card>

              <Card className="bg-green-950/30 border-green-800">
                <CardContent className="pt-6 text-center">
                  <p className="text-6xl font-bold text-green-500 mb-2">3%</p>
                  <p className="text-white text-lg">inteligente accede al 78% invisible</p>
                </CardContent>
              </Card>
            </div>

            <p className="text-2xl font-bold text-yellow-400 pt-6">
              Nosotros te mostramos la puerta trasera.
            </p>
          </div>
        </div>
      </section>

      {/* Por Qué Todo Falla */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          Por Qué <span className="text-red-500">TODO Lo Demás FALLA:</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: 'Cursos de Inglés ($5,000+)',
              description: 'Puedes hablar perfecto. No importa si aplicas donde todos aplican.'
            },
            {
              title: 'Agencias de Empleo',
              description: 'Te cobran para enviarte a los mismos lugares que ya te rechazaron.'
            },
            {
              title: 'Certificaciones/Títulos USA ($40,000+)',
              description: '2 años estudiando mientras otros consiguen trabajo HOY.'
            },
            {
              title: 'Aplicar 100x en Indeed',
              description: 'Es gritar en el desierto. ATS te filtra automáticamente.'
            }
          ].map((item, idx) => (
            <Card key={idx} className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <div className="flex items-start gap-3">
                  <XCircle className="w-8 h-8 text-red-500 flex-shrink-0 mt-1" />
                  <div>
                    <CardTitle className="text-xl text-red-400">{item.title}</CardTitle>
                    <p className="text-slate-300 mt-2">{item.description}</p>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Lo Que Recibes */}
      <section className="bg-gradient-to-b from-blue-950/30 to-slate-950 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-yellow-500 text-black text-lg px-6 py-2 mb-4">
              ACCESO INMEDIATO
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-black text-white">
              Lo Que Recibes <span className="text-green-400">HOY:</span>
            </h2>
          </div>

          <Card className="max-w-5xl mx-auto bg-slate-900/80 border-blue-700">
            <CardHeader>
              <CardTitle className="text-3xl text-center text-yellow-400">
                📦 THE INVISIBLE JOB SYSTEM™
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                {
                  title: 'MÓDULO 1: Mapa del Mercado Oculto',
                  items: [
                    '847 empresas que PREFIEREN bilingües (con emails directos)',
                    'Managers que contratan SIN publicar',
                    'Calendario de hiring cycles secretos'
                  ]
                },
                {
                  title: 'MÓDULO 2: Backdoor Email Templates',
                  items: [
                    '12 emails que generan 73% response rate',
                    'Subject lines que OBLIGAN abrir',
                    'Follow-up sequence automática'
                  ]
                },
                {
                  title: 'MÓDULO 3: Interview Domination Kit',
                  items: [
                    '15 frases que te hacen sonar "americano profesional"',
                    'Respuestas a las 20 preguntas trampa',
                    'Cómo convertir tu acento en VENTAJA'
                  ]
                },
                {
                  title: 'MÓDULO 4: Resume Magnético 2.0',
                  items: [
                    'Template ATS-proof',
                    'Keywords por industria',
                    'Cómo mostrar experiencia extranjera como ASSET'
                  ]
                }
              ].map((module, idx) => (
                <Card key={idx} className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-xl text-green-400 flex items-center gap-2">
                      <Zap className="w-6 h-6" />
                      {module.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {module.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-white">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}

              {/* Bonus */}
              <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border-2 border-yellow-500 rounded-lg p-6 space-y-3">
                <p className="text-2xl font-bold text-yellow-400 text-center">
                  BONUS HOY SOLAMENTE:
                </p>
                <div className="space-y-2">
                  {[
                    { name: 'LinkedIn Stealth Mode', value: '$497' },
                    { name: 'Salary Negotiation Scripts', value: '$297' },
                    { name: '100 Hiring Managers Emails', value: '$997' }
                  ].map((bonus, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-black/30 p-3 rounded">
                      <span className="text-white flex items-center gap-2">
                        <Award className="w-5 h-5 text-yellow-400" />
                        🎁 {bonus.name}
                      </span>
                      <span className="text-yellow-400 font-bold">{bonus.value} valor</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Prueba Social - TESTEMUNHOS COM FOTOS */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-4">
          Prueba Social <span className="text-green-400">REAL</span>
        </h2>
        <p className="text-center text-slate-300 mb-12 text-lg">Fotos reales de latinos en oficinas corporativas</p>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            {
              quote: '19 días. De construction a IT.',
              name: 'Carlos R.',
              result: 'ahora $78K/año',
              stars: 5,
              avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop'
            },
            {
              quote: 'Indeed: 0 respuestas. Backdoor: 3 ofertas.',
              name: 'Ana M.',
              result: 'ahora $69K/año',
              stars: 5,
              avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&h=150&fit=crop'
            },
            {
              quote: 'Mejor $27 invertidos en mi vida.',
              name: 'Miguel S.',
              result: 'ahora $71K/año',
              stars: 5,
              avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop'
            }
          ].map((testimonial, idx) => (
            <Card key={idx} className="bg-slate-900/50 border-green-800 hover:scale-105 transition-transform">
              <CardContent className="pt-6 space-y-4">
                {/* Foto do testemunho */}
                <div className="flex justify-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-24 h-24 rounded-full border-4 border-green-500 object-cover shadow-xl"
                  />
                </div>
                <div className="flex gap-1 justify-center">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-white text-lg italic text-center">
                  "{testimonial.quote}"
                </blockquote>
                <div className="text-center">
                  <p className="text-slate-300 font-semibold">- {testimonial.name}</p>
                  <p className="text-green-400 font-bold text-xl">{testimonial.result}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Garantías - SELO DOURADO GRANDE */}
      <section className="bg-slate-900/50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-4">
            Garantía <span className="text-green-400">TRIPLE</span> Sin Riesgo:
          </h2>

          {/* SELO DOURADO GRANDE */}
          <div className="flex justify-center mb-12">
            <div className="relative">
              <div className="w-48 h-48 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl border-8 border-yellow-300 animate-pulse">
                <div className="text-center">
                  <Shield className="w-20 h-20 text-yellow-950 mx-auto mb-2" />
                  <p className="text-yellow-950 font-black text-xl">100%</p>
                  <p className="text-yellow-950 font-bold text-sm">GARANTIZADO</p>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-white font-black text-xs border-4 border-white shadow-xl">
                90 DÍAS
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Clock,
                title: 'GARANTÍA #1',
                description: 'Primera entrevista en 21 días o devolvemos 100%'
              },
              {
                icon: DollarSign,
                title: 'GARANTÍA #2',
                description: 'Si no ganas +$65K/año, devolvemos 100%'
              },
              {
                icon: Shield,
                title: 'GARANTÍA #3',
                description: '90 días para probar TODO - sin preguntas'
              }
            ].map((guarantee, idx) => (
              <Card key={idx} className="bg-green-950/20 border-green-700">
                <CardContent className="pt-6 text-center space-y-4">
                  <guarantee.icon className="w-16 h-16 text-green-400 mx-auto" />
                  <h3 className="text-xl font-bold text-green-400">{guarantee.title}</h3>
                  <p className="text-white">{guarantee.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-2xl font-bold text-white mt-12">
            Literalmente <span className="text-green-400">CERO riesgo</span>. Todo el upside es tuyo.
          </p>
        </div>
      </section>

      {/* Costo de NO Actuar */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          El Costo de <span className="text-red-500">NO Actuar:</span>
        </h2>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-red-950/30 border-red-800 mb-8">
            <CardContent className="pt-6 space-y-4 text-white text-lg">
              <div className="flex items-center justify-between">
                <span>Cada mes limpiando casas:</span>
                <span className="text-red-400 font-bold">-$3,500 perdidos</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Cada año:</span>
                <span className="text-red-400 font-bold text-2xl">-$42,000 menos</span>
              </div>
              <div className="flex items-center justify-between border-t border-red-800 pt-4">
                <span className="text-xl">5 años:</span>
                <span className="text-red-400 font-bold text-3xl">-$210,000</span>
              </div>
              <p className="text-center text-red-300 italic pt-4">
                (que nunca recuperarás)
              </p>
            </CardContent>
          </Card>

          <div className="text-center text-4xl font-bold text-white mb-8">VS.</div>

          <Card className="bg-green-950/30 border-green-700">
            <CardContent className="pt-6 space-y-4">
              <div className="text-center space-y-2">
                <p className="text-white text-2xl">
                  <span className="text-green-400 font-bold text-4xl">$27</span> hoy
                </p>
                <p className="text-white text-xl">=</p>
                <p className="text-green-400 font-bold text-4xl">+$42,000+ extra</p>
                <p className="text-white text-xl">por año</p>
              </div>
              <div className="bg-green-600 text-white text-center py-4 rounded-lg mt-6">
                <p className="text-3xl font-bold">ROI: 1,556X</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ Rápido */}
      <section className="bg-slate-950 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
            Preguntas Frecuentes Rápidas:
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                q: '¿Necesito green card?',
                a: 'No. Work permit es suficiente.'
              },
              {
                q: '¿Mi inglés es suficiente?',
                a: 'Si entiendes esta página, SÍ.'
              },
              {
                q: '¿Funciona en mi estado?',
                a: '50 estados cubiertos + remote jobs.'
              },
              {
                q: '¿Y si no tengo experiencia USA?',
                a: 'El sistema convierte experiencia extranjera en ventaja.'
              },
              {
                q: '¿Cuánto tiempo toma por día?',
                a: '1 hora por día por 21 días.'
              },
              {
                q: '¿Cuándo veo resultados?',
                a: 'Primera entrevista garantizada en 21 días.'
              }
            ].map((faq, idx) => (
              <Card key={idx} className="bg-slate-900/50 border-slate-800">
                <CardContent className="pt-6">
                  <p className="text-yellow-400 font-bold mb-2">"{faq.q}"</p>
                  <p className="text-white text-lg">→ {faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final - Precio */}
      <section id="cta-final" className="bg-gradient-to-b from-green-950/30 to-slate-950 py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto bg-slate-900 border-green-600 border-4">
            <CardContent className="pt-8 space-y-8">
              <div className="text-center space-y-4">
                <Badge variant="destructive" className="text-lg px-6 py-2 animate-pulse">
                  ⏰ URGENCIA REAL
                </Badge>

                <h2 className="text-3xl font-bold text-white">
                  PRECIO ESPECIAL EXPIRA EN:
                </h2>

                <div className="flex justify-center gap-3">
                  <div className="text-center">
                    <div className="bg-red-600 text-white text-4xl font-bold px-6 py-4 rounded-lg">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </div>
                    <p className="text-slate-400 text-sm mt-1">HORAS</p>
                  </div>
                  <div className="text-4xl text-white self-center">:</div>
                  <div className="text-center">
                    <div className="bg-red-600 text-white text-4xl font-bold px-6 py-4 rounded-lg">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </div>
                    <p className="text-slate-400 text-sm mt-1">MIN</p>
                  </div>
                  <div className="text-4xl text-white self-center">:</div>
                  <div className="text-center">
                    <div className="bg-red-600 text-white text-4xl font-bold px-6 py-4 rounded-lg">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </div>
                    <p className="text-slate-400 text-sm mt-1">SEG</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-center">
                <div className="flex items-center justify-center gap-4">
                  <span className="text-slate-400 line-through text-2xl">$347</span>
                  <Badge className="bg-red-600 text-white text-lg px-4 py-1">72% OFF</Badge>
                </div>
                <p className="text-green-400 text-6xl font-black">$27</p>
                <p className="text-white text-xl">Ahorras: <span className="text-green-400 font-bold">$320</span></p>
              </div>

              <div className="bg-red-950/30 border-2 border-red-600 rounded-lg p-4 text-center">
                <p className="text-red-400 font-bold text-xl">
                  Solo tenemos {copiesLeft} copias a este precio
                </p>
                <p className="text-slate-300 text-sm mt-2">
                  (Después sube a $347 automáticamente)
                </p>
              </div>

              <Button
                size="lg"
                className="w-full bg-green-600 hover:bg-green-700 text-white text-2xl py-8 h-auto rounded-full shadow-2xl hover:scale-105 transition-transform font-black"
              >
                🔥 SÍ, QUIERO MI TRABAJO DE OFICINA - $27
              </Button>

              {/* PAGAMENTO SEGURO: Logos de cartões + SSL */}
              <div className="bg-slate-800/50 rounded-lg p-6 space-y-4">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Shield className="w-6 h-6 text-green-500" />
                  <p className="text-green-400 font-bold text-lg">🔒 PAGAMENTO 100% SEGURO SSL</p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  {/* Visa */}
                  <div className="bg-white px-6 py-3 rounded shadow-lg">
                    <svg className="h-8" viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.5 2L15.8 14H12.9L15.6 2H18.5ZM27.7 9.2C27.7 8.3 28.5 7.8 29.8 7.7C30.5 7.7 31.4 7.8 32.2 8.2L32.7 5.8C31.8 5.5 30.9 5.3 29.8 5.3C27 5.3 25 6.8 25 9C25 10.7 26.5 11.6 27.6 12.2C28.8 12.8 29.2 13.1 29.2 13.6C29.2 14.3 28.3 14.6 27.5 14.6C26.2 14.6 25.5 14.4 24.4 13.9L23.9 16.4C25 16.8 26 17 27.4 17C30.4 17 32.4 15.6 32.4 13.2C32.4 10.6 29.2 10.5 27.7 9.2ZM41.3 14H44L41.7 2H39.2C38.5 2 38 2.3 37.7 2.9L33.2 14H36.2L36.8 12.3H40.5L41.3 14ZM37.6 10L38.9 6.5L39.7 10H37.6ZM12.6 2L9.7 11.1L9.4 9.6C8.9 7.8 7.2 5.8 5.3 4.8L7.9 14H10.9L15.6 2H12.6Z" fill="#1434CB"/>
                      <path d="M7.1 2H2L2 2.3C5.6 3.2 8 5.4 9.2 8.2L8 3C7.8 2.4 7.3 2.1 6.6 2H7.1Z" fill="#F7981D"/>
                    </svg>
                  </div>

                  {/* Mastercard */}
                  <div className="bg-white px-6 py-3 rounded shadow-lg">
                    <svg className="h-8" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="16" cy="16" r="12" fill="#EB001B"/>
                      <circle cx="32" cy="16" r="12" fill="#F79E1B"/>
                      <path d="M24 8C21.7909 9.76805 20.4 12.5189 20.4 15.6C20.4 18.6811 21.7909 21.432 24 23.2C26.2091 21.432 27.6 18.6811 27.6 15.6C27.6 12.5189 26.2091 9.76805 24 8Z" fill="#FF5F00"/>
                    </svg>
                  </div>

                  {/* American Express */}
                  <div className="bg-white px-6 py-3 rounded shadow-lg">
                    <svg className="h-8" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="48" height="32" rx="4" fill="#006FCF"/>
                      <path d="M10.5 12H8L11 20H13.5L16.5 12H14L12.25 17.5L10.5 12ZM17 12L14.5 20H17L17.5 18H20L20.5 20H23L20 12H17ZM18.2 16L18.8 14L19.4 16H18.2ZM24 12V20H26.5V17H27.5L29 20H31.5L29.8 16.8C30.5 16.4 31 15.6 31 14.5C31 13 29.8 12 28 12H24ZM26.5 14H27.5C28 14 28.5 14.3 28.5 14.8C28.5 15.3 28 15.6 27.5 15.6H26.5V14ZM32 12V20H37V18H34.5V16.5H37V14.5H34.5V14H37V12H32Z" fill="white"/>
                    </svg>
                  </div>

                  {/* Discover */}
                  <div className="bg-white px-6 py-3 rounded shadow-lg">
                    <svg className="h-8" viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="48" height="32" rx="4" fill="#FF6000"/>
                      <path d="M6 12H8.5C10 12 11 13 11 14.5C11 16 10 17 8.5 17H7.5V20H6V12ZM7.5 15.5H8.5C9 15.5 9.5 15 9.5 14.5C9.5 14 9 13.5 8.5 13.5H7.5V15.5ZM12 12H13.5V20H12V12ZM15 16.5C15 14.5 16.5 13 18.5 13C19.5 13 20.5 13.5 21 14.5L19.8 15.2C19.5 14.7 19 14.5 18.5 14.5C17.5 14.5 16.5 15.3 16.5 16.5C16.5 17.7 17.5 18.5 18.5 18.5C19 18.5 19.5 18.3 19.8 17.8L21 18.5C20.5 19.5 19.5 20 18.5 20C16.5 20 15 18.5 15 16.5Z" fill="white"/>
                      <ellipse cx="38" cy="16" rx="10" ry="16" fill="#FFAE00"/>
                    </svg>
                  </div>
                </div>
                <p className="text-center text-slate-400 text-sm">
                  Pago seguro con encriptación SSL 256-bit - Acceso inmediato
                </p>
              </div>

              <div className="text-center space-y-2 pt-4 border-t border-slate-800">
                <p className="text-white font-semibold">O en 2 pagos de $15</p>
                <p className="text-slate-400 text-sm">Sin intereses - Sin verificación de crédito</p>
              </div>

              <div className="flex items-center justify-center gap-2 text-slate-400">
                <Users className="w-5 h-5" />
                <span>{viewersCount} personas viendo esta página ahora</span>
              </div>

              {/* ESCASSEZ: Segunda barra de progresso */}
              <div className="space-y-3 pt-6 border-t border-slate-800">
                <div className="bg-slate-800 rounded-full h-6 overflow-hidden border-2 border-red-500">
                  <div className="bg-gradient-to-r from-red-600 to-red-500 h-full flex items-center justify-center" style={{width: '82%'}}>
                    <span className="text-white text-sm font-bold">82% VENDIDO</span>
                  </div>
                </div>
                <p className="text-red-400 font-bold text-center">⚠️ Quedan solo 9 copias a $27 - Después sube a $347</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* P.S. Final Push */}
      <section className="container mx-auto px-4 py-16">
        <Card className="max-w-4xl mx-auto bg-yellow-950/20 border-yellow-700">
          <CardHeader>
            <CardTitle className="text-3xl text-yellow-400 text-center">
              P.S. - Lea Esto Si Todavía Duda:
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-white text-lg">
            <p>
              Mientras lees esto, alguien como tú acaba de conseguir su primera entrevista usando el Backdoor Protocol.
            </p>

            <div className="bg-slate-900 p-6 rounded-lg space-y-4">
              <p className="font-bold text-xl text-center">Mañana estarás:</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-red-400">
                  <XCircle className="w-6 h-6" />
                  <span>En el mismo trabajo por $15/hora</span>
                </div>
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>Con acceso al 78% de trabajos invisibles</span>
                </div>
              </div>
            </div>

            <p className="text-2xl font-bold text-center text-yellow-400">
              La decisión es tuya.
            </p>

            <p className="text-center">
              Pero cada día que esperas es <span className="text-red-400 font-bold">literalmente dinero perdido</span>.
            </p>

            <p className="text-center text-xl">
              María esperó 2 años. <span className="font-bold text-yellow-400">No seas María.</span>
            </p>

            <Button
              onClick={scrollToCTA}
              size="lg"
              className="w-full bg-green-600 hover:bg-green-700 text-white text-2xl py-8 h-auto rounded-full shadow-2xl hover:scale-105 transition-transform font-black mt-8"
            >
              ACCESO INMEDIATO POR $27
            </Button>

            <p className="text-center text-slate-400 text-sm">
              Garantía 90 días - Riesgo CERO
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Footer Trust Badges */}
      <section className="bg-slate-950 py-8 border-t border-slate-800">
        <div className="container mx-auto px-4">
          {/* Prova Social Final */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 bg-green-950/30 border-2 border-green-600 rounded-full px-8 py-4">
              <Users className="w-8 h-8 text-green-400" />
              <div className="text-left">
                <p className="text-3xl font-black text-green-400">1.247</p>
                <p className="text-sm text-white">Latinos ya empleados</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6" />
              <span>Pago Seguro SSL</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6" />
              <span>Garantía 90 Días</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="w-6 h-6" />
              <span>Resultados Garantizados</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-6 h-6" />
              <span>Acceso Inmediato</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
