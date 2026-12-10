import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Perfil() {
  const [usuario, setUsuario] = useState(null)

  useEffect(() => { 
    supabase.auth.getUser().then(({ data: { user } }) => setUsuario(user)) 
  }, [])

  const cerrarSesion = async () => { 
    await supabase.auth.signOut(); 
    window.location.reload() 
  }

  if (!usuario) return <p style={{ textAlign: 'center', marginTop: '50px', color: '#ff7b00' }}>Cargando perfil...</p>

  // Sacamos la primera letra del correo para el avatar
  const inicial = usuario.email.charAt(0).toUpperCase()

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h1 style={{ color: '#ff7b00', marginBottom: '30px' }}>Mi Perfil</h1>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        
        {/* Tarjeta Izquierda: Avatar */}
        <div style={{ backgroundColor: '#1e1e1e', padding: '40px 30px', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '200px', borderTop: '5px solid #ff7b00' }}>
          <div style={{ 
            width: '100px', 
            height: '100px', 
            borderRadius: '50%', 
            backgroundColor: '#ff7b00', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            fontSize: '40px', 
            fontWeight: 'bold', 
            color: '#121212',
            marginBottom: '15px'
          }}>
            {inicial}
          </div>
          <h3 style={{ margin: 0, color: '#fff', textAlign: 'center', wordBreak: 'break-all' }}>{usuario.email}</h3>
        </div>

        {/* Tarjeta Derecha: Información */}
        <div style={{ flex: 1, backgroundColor: '#1e1e1e', padding: '30px', borderRadius: '12px', minWidth: '300px' }}>
          <h3 style={{ margin: '0 0 20px 0', color: '#ff7b00' }}>Información de la Cuenta</h3>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '12px', color: '#777', fontWeight: 'bold', letterSpacing: '1px' }}>CORREO ELECTRÓNICO</label>
            <p style={{ margin: '5px 0 0 0', fontSize: '16px', color: '#fff' }}>{usuario.email}</p>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '12px', color: '#777', fontWeight: 'bold', letterSpacing: '1px' }}>ID DE USUARIO (UID)</label>
            <p style={{ margin: '5px 0 0 0', fontSize: '13px', color: '#aaa', wordBreak: 'break-all', fontFamily: 'monospace' }}>{usuario.id}</p>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <label style={{ fontSize: '12px', color: '#777', fontWeight: 'bold', letterSpacing: '1px' }}>FECHA DE REGISTRO</label>
            <p style={{ margin: '5px 0 0 0', fontSize: '16px', color: '#fff' }}>
              {new Date(usuario.created_at).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          <div style={{ borderTop: '1px solid #333', paddingTop: '20px' }}>
            <button 
              onClick={cerrarSesion} 
              style={{ 
                padding: '12px 20px', 
                cursor: 'pointer', 
                backgroundColor: 'transparent', 
                color: '#d32f2f', 
                border: '2px solid #d32f2f', 
                borderRadius: '6px', 
                fontWeight: 'bold',
                transition: '0.2s'
              }}
              onMouseOver={(e) => { e.target.style.backgroundColor = '#d32f2f'; e.target.style.color = 'white'; }}
              onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#d32f2f'; }}
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}