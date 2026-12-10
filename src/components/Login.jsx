import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [esRegistro, setEsRegistro] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensaje('')
    if (esRegistro) {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setMensaje('Error al registrar: ' + error.message)
      else { setMensaje('¡Cuenta creada! Ya puedes iniciar sesión.'); setEsRegistro(false) }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setMensaje('Error: ' + error.message)
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f4f4f4', padding: '20px' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0px 8px 24px rgba(0,0,0,0.1)', width: '380px', textAlign: 'center', color: '#333' }}>
        
        <h2 style={{ marginTop: 0, color: '#ff7b00', fontSize: '28px', marginBottom: '8px' }}>
          {esRegistro ? 'Crear Cuenta' : 'Iniciar Sesión'}
        </h2>
        <p style={{ color: '#777', fontSize: '14px', marginBottom: '30px' }}>
          {esRegistro ? 'Ingresa tus datos para registrarte' : 'Accede a tu glosario personal'}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="email" 
            placeholder="Correo electrónico" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            style={{ padding: '12px', fontSize: '15px', borderRadius: '8px', border: '1px solid #ccc', outline: 'none' }} 
            required 
          />
          <input 
            type="password" 
            placeholder="Contraseña" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={{ padding: '12px', fontSize: '15px', borderRadius: '8px', border: '1px solid #ccc', outline: 'none' }} 
            required 
          />
          
          <button type="submit" style={{ marginTop: '10px', padding: '12px', cursor: 'pointer', backgroundColor: '#ff7b00', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '16px' }}>
            {esRegistro ? 'Registrarse' : 'Entrar'}
          </button>
        </form>

        <div style={{ marginTop: '25px', fontSize: '14px', color: '#777' }}>
          {esRegistro ? '¿Ya tienes cuenta? ' : '¿No tienes cuenta? '}
          <span onClick={() => { setEsRegistro(!esRegistro); setMensaje(''); }} style={{ color: '#ff7b00', cursor: 'pointer', fontWeight: 'bold' }}>
            {esRegistro ? 'Inicia Sesión' : 'Regístrate aquí'}
          </span>
        </div>
        
        {mensaje && <p style={{ marginTop: '20px', color: '#d32f2f', fontSize: '14px', backgroundColor: '#fde0e0', padding: '10px', borderRadius: '5px' }}>{mensaje}</p>}
      </div>
    </div>
  )
}