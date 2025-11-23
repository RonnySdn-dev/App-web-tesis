// frontend/src/lib/practice-client.js
// Servicio para manejar simulacros y resultados

export class PracticeClient {
  // Obtener todos los resultados de un usuario
    static getResults(userId) {
        try {
        const key = `studyfetch_practice_results_${userId}`;
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : [];
        } catch (error) {
        console.error('Error obteniendo resultados:', error);
        return [];
        }
    }

    // Guardar nuevo resultado
    static saveResult(userId, score, totalQuestions, timeSpent) {
        try {
        const results = this.getResults(userId);
        
        const newResult = {
            id: Date.now().toString(),
            userId,
            score: parseFloat(score.toFixed(2)), // Nota sobre 20
            totalQuestions,
            timeSpent, // Tiempo en segundos
            date: new Date().toISOString(),
            timestamp: Date.now()
        };

        results.push(newResult);
        
        const key = `studyfetch_practice_results_${userId}`;
        localStorage.setItem(key, JSON.stringify(results));
        
        console.log('✅ Resultado guardado:', newResult);
        return newResult;
        } catch (error) {
        console.error('Error guardando resultado:', error);
        return null;
        }
    }

    // Obtener estadísticas de un usuario
    static getStatistics(userId) {
        const results = this.getResults(userId);
        
        if (results.length === 0) {
        return {
            totalAttempts: 0,
            averageScore: 0,
            highestScore: 0,
            lowestScore: 0,
            lastAttempt: null
        };
        }

        const scores = results.map(r => r.score);
        
        return {
        totalAttempts: results.length,
        averageScore: (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2),
        highestScore: Math.max(...scores).toFixed(2),
        lowestScore: Math.min(...scores).toFixed(2),
        lastAttempt: results[results.length - 1].date
        };
    }

    // Obtener banco de preguntas (simuladas para San Marcos)
    static getQuestions() {
        return [
        {
            id: 1,
            category: 'Matemáticas',
            question: 'Si x² - 5x + 6 = 0, ¿cuál es el valor de x?',
            options: [
            { id: 'A', text: 'x = 1 o x = 6' },
            { id: 'B', text: 'x = 2 o x = 3' },
            { id: 'C', text: 'x = -2 o x = -3' },
            { id: 'D', text: 'x = 4 o x = 5' },
            { id: 'E', text: 'x = 0 o x = 5' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 2,
            category: 'Razonamiento Verbal',
            question: '¿Cuál es el sinónimo de PERSPICAZ?',
            options: [
            { id: 'A', text: 'Torpe' },
            { id: 'B', text: 'Sagaz' },
            { id: 'C', text: 'Ingenuo' },
            { id: 'D', text: 'Descuidado' },
            { id: 'E', text: 'Distraído' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 3,
            category: 'Historia del Perú',
            question: '¿En qué año se firmó el Acta de Independencia del Perú?',
            options: [
            { id: 'A', text: '1810' },
            { id: 'B', text: '1821' },
            { id: 'C', text: '1824' },
            { id: 'D', text: '1879' },
            { id: 'E', text: '1901' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 4,
            category: 'Física',
            question: 'La velocidad de la luz en el vacío es aproximadamente:',
            options: [
            { id: 'A', text: '300,000 km/h' },
            { id: 'B', text: '300,000 m/s' },
            { id: 'C', text: '300,000 km/s' },
            { id: 'D', text: '3,000 km/s' },
            { id: 'E', text: '30,000 km/s' }
            ],
            correctAnswer: 'C'
        },
        {
            id: 5,
            category: 'Química',
            question: '¿Cuál es el símbolo químico del oro?',
            options: [
            { id: 'A', text: 'Go' },
            { id: 'B', text: 'Au' },
            { id: 'C', text: 'Ag' },
            { id: 'D', text: 'Or' },
            { id: 'E', text: 'Gd' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 6,
            category: 'Biología',
            question: '¿Cuántos cromosomas tiene una célula humana normal?',
            options: [
            { id: 'A', text: '23' },
            { id: 'B', text: '44' },
            { id: 'C', text: '46' },
            { id: 'D', text: '48' },
            { id: 'E', text: '52' }
            ],
            correctAnswer: 'C'
        },
        {
            id: 7,
            category: 'Geografía',
            question: '¿Cuál es el río más largo del Perú?',
            options: [
            { id: 'A', text: 'Río Rímac' },
            { id: 'B', text: 'Río Santa' },
            { id: 'C', text: 'Río Ucayali' },
            { id: 'D', text: 'Río Amazonas' },
            { id: 'E', text: 'Río Marañón' }
            ],
            correctAnswer: 'C'
        },
        {
            id: 8,
            category: 'Literatura',
            question: '¿Quién escribió "Los Ríos Profundos"?',
            options: [
            { id: 'A', text: 'César Vallejo' },
            { id: 'B', text: 'José María Arguedas' },
            { id: 'C', text: 'Mario Vargas Llosa' },
            { id: 'D', text: 'Ciro Alegría' },
            { id: 'E', text: 'Alfredo Bryce' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 9,
            category: 'Razonamiento Matemático',
            question: 'Si 5 obreros construyen un muro en 12 días, ¿cuántos días tardarán 3 obreros?',
            options: [
            { id: 'A', text: '15 días' },
            { id: 'B', text: '18 días' },
            { id: 'C', text: '20 días' },
            { id: 'D', text: '24 días' },
            { id: 'E', text: '30 días' }
            ],
            correctAnswer: 'C'
        },
        {
            id: 10,
            category: 'Economía',
            question: '¿Qué significa PBI?',
            options: [
            { id: 'A', text: 'Producto Bruto Interno' },
            { id: 'B', text: 'Producto Básico Internacional' },
            { id: 'C', text: 'Producción Base Industrial' },
            { id: 'D', text: 'Producto Bruto Industrial' },
            { id: 'E', text: 'Patrón Base Interno' }
            ],
            correctAnswer: 'A'
        },
        {
            id: 11,
            category: 'Matemáticas',
            question: '¿Cuál es el valor de π (pi) aproximadamente?',
            options: [
            { id: 'A', text: '2.14' },
            { id: 'B', text: '3.14' },
            { id: 'C', text: '4.14' },
            { id: 'D', text: '3.41' },
            { id: 'E', text: '2.71' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 12,
            category: 'Historia Universal',
            question: '¿En qué año cayó el Muro de Berlín?',
            options: [
            { id: 'A', text: '1985' },
            { id: 'B', text: '1987' },
            { id: 'C', text: '1989' },
            { id: 'D', text: '1991' },
            { id: 'E', text: '1993' }
            ],
            correctAnswer: 'C'
        },
        {
            id: 13,
            category: 'Física',
            question: '¿Cuál es la unidad de medida de la fuerza?',
            options: [
            { id: 'A', text: 'Joule' },
            { id: 'B', text: 'Watt' },
            { id: 'C', text: 'Newton' },
            { id: 'D', text: 'Pascal' },
            { id: 'E', text: 'Volt' }
            ],
            correctAnswer: 'C'
        },
        {
            id: 14,
            category: 'Química',
            question: '¿Cuál es la fórmula del agua?',
            options: [
            { id: 'A', text: 'H₃O' },
            { id: 'B', text: 'H₂O' },
            { id: 'C', text: 'HO₂' },
            { id: 'D', text: 'H₂O₂' },
            { id: 'E', text: 'HO' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 15,
            category: 'Biología',
            question: '¿Qué gas expulsan las plantas durante la fotosíntesis?',
            options: [
            { id: 'A', text: 'Nitrógeno' },
            { id: 'B', text: 'Dióxido de carbono' },
            { id: 'C', text: 'Oxígeno' },
            { id: 'D', text: 'Hidrógeno' },
            { id: 'E', text: 'Metano' }
            ],
            correctAnswer: 'C'
        },
        {
            id: 16,
            category: 'Geografía',
            question: '¿Cuál es la capital de Francia?',
            options: [
            { id: 'A', text: 'Londres' },
            { id: 'B', text: 'Berlín' },
            { id: 'C', text: 'Madrid' },
            { id: 'D', text: 'París' },
            { id: 'E', text: 'Roma' }
            ],
            correctAnswer: 'D'
        },
        {
            id: 17,
            category: 'Literatura',
            question: '¿Quién escribió "Cien Años de Soledad"?',
            options: [
            { id: 'A', text: 'Pablo Neruda' },
            { id: 'B', text: 'Gabriel García Márquez' },
            { id: 'C', text: 'Jorge Luis Borges' },
            { id: 'D', text: 'Octavio Paz' },
            { id: 'E', text: 'Carlos Fuentes' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 18,
            category: 'Razonamiento Verbal',
            question: 'ANTÓNIMO de ELOCUENTE:',
            options: [
            { id: 'A', text: 'Expresivo' },
            { id: 'B', text: 'Locuaz' },
            { id: 'C', text: 'Taciturno' },
            { id: 'D', text: 'Hablador' },
            { id: 'E', text: 'Comunicativo' }
            ],
            correctAnswer: 'C'
        },
        {
            id: 19,
            category: 'Historia del Perú',
            question: '¿Quién fue el último emperador inca?',
            options: [
            { id: 'A', text: 'Huayna Cápac' },
            { id: 'B', text: 'Atahualpa' },
            { id: 'C', text: 'Túpac Amaru II' },
            { id: 'D', text: 'Manco Inca' },
            { id: 'E', text: 'Pachacútec' }
            ],
            correctAnswer: 'B'
        },
        {
            id: 20,
            category: 'Matemáticas',
            question: '¿Cuánto es 15% de 200?',
            options: [
            { id: 'A', text: '20' },
            { id: 'B', text: '25' },
            { id: 'C', text: '30' },
            { id: 'D', text: '35' },
            { id: 'E', text: '40' }
            ],
            correctAnswer: 'C'
        }
        ];
    }

    // Obtener 10 preguntas aleatorias
    static getRandomQuestions(count = 10) {
        const allQuestions = this.getQuestions();
        const shuffled = allQuestions.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    // Calcular nota (escala vigesimal)
    static calculateScore(correctAnswers, totalQuestions) {
        return (correctAnswers / totalQuestions) * 20;
    }

    // Obtener color según nota
    static getScoreColor(score) {
        if (score <= 10) return 'red';
        if (score <= 16) return 'orange';
        return 'green';
    }

    // Obtener todos los resultados (para admin)
    static getAllResults() {
        try {
        const results = [];
        
        // Iterar sobre todas las claves de localStorage
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            
            if (key && key.startsWith('studyfetch_practice_results_')) {
            const userId = key.replace('studyfetch_practice_results_', '');
            const userResults = this.getResults(userId);
            
            results.push({
                userId: parseInt(userId),
                results: userResults
            });
            }
        }
        
        return results;
        } catch (error) {
        console.error('Error obteniendo todos los resultados:', error);
        return [];
        }
    }
}