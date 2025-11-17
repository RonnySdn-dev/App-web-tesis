import './globals.css'

export const metadata = {
    title: 'STUDYFETCH - Preparación para San Marcos',
    description: 'Plataforma especializada para el examen de admisión UNMSM',
    }

    export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className="font-sans bg-light text-dark">
                {children}
            </body>
        </html>
    )
}