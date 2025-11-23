// frontend/src/app/dashboard/practice/page.jsx
'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { AuthClient } from '@/lib/auth-client'
import { PracticeClient } from '@/lib/practice-client'
import { Clock, CheckCircle, XCircle, Award, TrendingUp } from 'lucide-react'

export default function PracticePage() {
    const [questions, setQuestions] = useState([])
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
    const [answers, setAnswers] = useState({})
    const [timeLeft, setTimeLeft] = useState(1800) // 30 minutos en segundos
    const [examStarted, setExamStarted] = useState(false)
    const [examFinished, setExamFinished] = useState(false)
    const [score, setScore] = useState(0)
    const [correctCount, setCorrectCount] = useState(0)
    const [showResults, setShowResults] = useState(false)
    const timerRef = useRef(null)
    const router = useRouter()
    const currentUser = AuthClient.getCurrentUser()

    useEffect(() => {
        if (!currentUser) {
        router.push('/auth/login')
        return
        }
    }, [currentUser, router])

    useEffect(() => {
        if (examStarted && !examFinished) {
        timerRef.current = setInterval(() => {
            setTimeLeft((prev) => {
            if (prev <= 1) {
                handleFinishExam()
                return 0
            }
            return prev - 1
            })
        }, 1000)
        }

        return () => {
        if (timerRef.current) {
            clearInterval(timerRef.current)
        }
        }
    }, [examStarted, examFinished])

    const startExam = () => {
        const randomQuestions = PracticeClient.getRandomQuestions(10)
        setQuestions(randomQuestions)
        setExamStarted(true)
    }

    const handleAnswerSelect = (questionId, optionId) => {
        setAnswers({
        ...answers,
        [questionId]: optionId
        })
    }

    const handleFinishExam = () => {
        if (timerRef.current) {
        clearInterval(timerRef.current)
        }

        // Calcular respuestas correctas
        let correct = 0
        questions.forEach((q) => {
        if (answers[q.id] === q.correctAnswer) {
            correct++
        }
        })

        const finalScore = PracticeClient.calculateScore(correct, questions.length)
        const timeSpent = 1800 - timeLeft

        // Guardar resultado
        PracticeClient.saveResult(currentUser.id, finalScore, questions.length, timeSpent)

        setCorrectCount(correct)
        setScore(finalScore)
        setExamFinished(true)
        setShowResults(true)
    }

    const handleGoBack = () => {
        router.push('/dashboard/chat')
    }

    const handleRetry = () => {
        setQuestions([])
        setCurrentQuestionIndex(0)
        setAnswers({})
        setTimeLeft(1800)
        setExamStarted(false)
        setExamFinished(false)
        setScore(0)
        setCorrectCount(0)
        setShowResults(false)
    }

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const getScoreColorClass = (score) => {
        if (score <= 10) return 'text-red-600 bg-red-100 border-red-300'
        if (score <= 16) return 'text-orange-600 bg-orange-100 border-orange-300'
        return 'text-green-600 bg-green-100 border-green-300'
    }

    const getScoreEmoji = (score) => {
        if (score <= 10) return '😔'
        if (score <= 16) return '😊'
        return '🎉'
    }

    if (!currentUser) {
        return null
    }

    // Pantalla de inicio
    if (!examStarted) {
        return (
        <div className="min-h-screen bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center p-6">
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
            <div className="text-center mb-8">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-dark mb-2">Simulacro de Admisión</h1>
                <p className="text-dark-600">Pon a prueba tus conocimientos</p>
            </div>

            <div className="space-y-6 mb-8">
                <div className="bg-light-100 p-6 rounded-2xl">
                <h3 className="font-semibold text-dark mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Instrucciones del Examen
                </h3>
                <ul className="space-y-2 text-dark-600">
                    <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>El examen consta de <strong>10 preguntas</strong> tipo admisión San Marcos</span>
                    </li>
                    <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Tienes <strong>30 minutos</strong> para completarlo</span>
                    </li>
                    <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>El examen se cerrará automáticamente al finalizar el tiempo</span>
                    </li>
                    <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Tu nota se calculará en escala vigesimal (0-20)</span>
                    </li>
                    <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>Solo se guardará tu puntaje final, no las respuestas</span>
                    </li>
                </ul>
                </div>

                <div className="bg-primary/10 p-6 rounded-2xl border-2 border-primary/20">
                <p className="text-dark text-center">
                    ¿Estás listo para demostrar tus conocimientos? 🎯
                </p>
                </div>
            </div>

            <div className="flex gap-4">
                <button
                onClick={handleGoBack}
                className="flex-1 border-2 border-light-300 hover:bg-light-200 text-dark py-3 px-6 rounded-xl font-semibold transition"
                >
                Cancelar
                </button>
                <button
                onClick={startExam}
                className="flex-1 bg-primary hover:bg-primary-600 text-white py-3 px-6 rounded-xl font-semibold transition"
                >
                Comenzar Examen
                </button>
            </div>
            </div>
        </div>
        )
    }

    // Pantalla de resultados
    if (showResults) {
        return (
        <div className="min-h-screen bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center p-6">
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
            <div className="text-center mb-8">
                <div className={`w-32 h-32 ${getScoreColorClass(score).split(' ')[1]} rounded-full flex items-center justify-center mx-auto mb-6 border-4 ${getScoreColorClass(score).split(' ')[2]}`}>
                <span className="text-5xl font-bold">{score.toFixed(1)}</span>
                </div>
                <div className="text-6xl mb-4">{getScoreEmoji(score)}</div>
                <h2 className="text-3xl font-bold text-dark mb-2">
                {score <= 10 ? '¡Sigue practicando!' : score <= 16 ? '¡Buen trabajo!' : '¡Excelente!'}
                </h2>
                <p className="text-dark-600">Tu nota ha sido registrada exitosamente</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-light-100 p-6 rounded-2xl text-center">
                <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-dark">{correctCount}</p>
                <p className="text-sm text-dark-600">Correctas</p>
                </div>
                <div className="bg-light-100 p-6 rounded-2xl text-center">
                <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-dark">{questions.length - correctCount}</p>
                <p className="text-sm text-dark-600">Incorrectas</p>
                </div>
            </div>

            <div className="bg-light-100 p-6 rounded-2xl mb-8">
                <div className="flex items-center justify-between mb-2">
                <span className="text-dark-600">Tiempo utilizado</span>
                <span className="font-semibold text-dark">{formatTime(1800 - timeLeft)}</span>
                </div>
                <div className="flex items-center justify-between">
                <span className="text-dark-600">Preguntas totales</span>
                <span className="font-semibold text-dark">{questions.length}</span>
                </div>
            </div>

            <div className="flex gap-4">
                <button
                onClick={handleGoBack}
                className="flex-1 border-2 border-light-300 hover:bg-light-200 text-dark py-3 px-6 rounded-xl font-semibold transition"
                >
                Volver al Chat
                </button>
                <button
                onClick={handleRetry}
                className="flex-1 bg-primary hover:bg-primary-600 text-white py-3 px-6 rounded-xl font-semibold transition"
                >
                Nuevo Simulacro
                </button>
            </div>
            </div>
        </div>
        )
    }

    // Pantalla del examen
    const currentQuestion = questions[currentQuestionIndex]
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100

    return (
        <div className="min-h-screen bg-light">
        {/* Header con timer */}
        <header className="bg-white border-b border-light-300 sticky top-0 z-50 shadow-sm">
            <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                    <span className="font-bold text-white">SF</span>
                </div>
                <div>
                    <h1 className="text-xl font-bold text-dark">Simulacro de Admisión</h1>
                    <p className="text-sm text-dark-600">
                    Pregunta {currentQuestionIndex + 1} de {questions.length}
                    </p>
                </div>
                </div>

                <div className={`flex items-center gap-2 px-6 py-3 rounded-xl ${timeLeft <= 300 ? 'bg-red-100 text-red-600' : 'bg-primary/10 text-primary'}`}>
                <Clock className="w-5 h-5" />
                <span className="text-2xl font-bold font-mono">{formatTime(timeLeft)}</span>
                </div>
            </div>

            {/* Barra de progreso */}
            <div className="mt-4 bg-light-200 rounded-full h-2 overflow-hidden">
                <div 
                className="bg-primary h-full transition-all duration-300"
                style={{ width: `${progress}%` }}
                />
            </div>
            </div>
        </header>

        {/* Contenido */}
        <div className="container mx-auto px-6 py-8 max-w-4xl">
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
            {/* Categoría */}
            <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                {currentQuestion.category}
            </div>

            {/* Pregunta */}
            <h2 className="text-2xl font-bold text-dark mb-8 leading-relaxed">
                {currentQuestion.question}
            </h2>

            {/* Opciones */}
            <div className="space-y-4">
                {currentQuestion.options.map((option) => {
                const isSelected = answers[currentQuestion.id] === option.id
                return (
                    <button
                    key={option.id}
                    onClick={() => handleAnswerSelect(currentQuestion.id, option.id)}
                    className={`w-full text-left p-6 rounded-xl border-2 transition-all ${
                        isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-light-300 hover:border-primary/50 hover:bg-light-100'
                    }`}
                    >
                    <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                        isSelected
                            ? 'bg-primary text-white'
                            : 'bg-light-200 text-dark-600'
                        }`}>
                        {option.id}
                        </div>
                        <span className={`flex-1 ${isSelected ? 'font-semibold text-dark' : 'text-dark-600'}`}>
                        {option.text}
                        </span>
                    </div>
                    </button>
                )
                })}
            </div>
            </div>

            {/* Botones de navegación */}
            <div className="flex gap-4">
            {currentQuestionIndex > 0 && (
                <button
                onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
                className="border-2 border-light-300 hover:bg-light-200 text-dark py-3 px-6 rounded-xl font-semibold transition"
                >
                ← Anterior
                </button>
            )}

            <div className="flex-1" />

            {currentQuestionIndex < questions.length - 1 ? (
                <button
                onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                disabled={!answers[currentQuestion.id]}
                className="bg-primary hover:bg-primary-600 text-white py-3 px-6 rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                Siguiente →
                </button>
            ) : (
                <button
                onClick={handleFinishExam}
                disabled={Object.keys(answers).length < questions.length}
                className="bg-green-600 hover:bg-green-700 text-white py-3 px-8 rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                <CheckCircle className="w-5 h-5" />
                Finalizar Examen
                </button>
            )}
            </div>

            {/* Indicador de preguntas respondidas */}
            <div className="mt-6 text-center text-dark-600">
            Has respondido {Object.keys(answers).length} de {questions.length} preguntas
            </div>
        </div>
        </div>
    )
}