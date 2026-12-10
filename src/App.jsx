import { useState, useEffect } from 'react'
import { supabase } from './lib/supabaseClient'
import Login from './components/Login'
import Glosario from './components/Glosario'
import VocabularioCarrera from './components/VocabularioCarrera'
import VocabularioGeneral from './components/VocabularioGeneral'
import Perfil from './components/Perfil' 
import Navegacion from './components/Navegacion'

function App() {
  const [sesion, setSesion] = useState(null)
  const [vistaActual, setVistaActual] = useState('verbos') 

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSesion(session))
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => setSesion(session))
    return () => authListener.subscription.unsubscribe()
  }, [])

  if (!sesion) return <Login />

  return (
    // Agregamos height: '100vh' y overflow: 'hidden' para que no haya doble barra de scroll
    <div style={{ display: 'flex', backgroundColor: '#121212', height: '100vh', overflow: 'hidden', color: '#e0e0e0', fontFamily: 'Segoe UI, sans-serif' }}>
      
      {/* El menú a la izquierda */}
      <Navegacion vistaActual={vistaActual} setVistaActual={setVistaActual} />
      
      {/* El contenido a la derecha, con su propio scroll interno */}
      <div style={{ flex: 1, padding: '30px', overflowY: 'auto', height: '100vh' }}>
        {vistaActual === 'verbos' && <Glosario />}
        {vistaActual === 'carrera' && <VocabularioCarrera />}
        {vistaActual === 'general' && <VocabularioGeneral />}
        {vistaActual === 'perfil' && <Perfil />}
      </div>
    </div>
  )
}
export default App