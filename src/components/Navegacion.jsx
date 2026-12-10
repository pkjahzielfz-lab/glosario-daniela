export default function Navegacion({ vistaActual, setVistaActual }) {
  const estiloBoton = (vista) => ({
    width: '100%',
    padding: '15px 20px',
    textAlign: 'left',
    background: vistaActual === vista ? '#ff7b00' : 'transparent', // Naranja para el activo
    color: vistaActual === vista ? '#121212' : '#e0e0e0',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '8px',
    marginBottom: '5px',
    transition: '0.2s'
  })

  return (
    <nav style={{ width: '250px', backgroundColor: '#1e1e1e', padding: '20px', display: 'flex', flexDirection: 'column', borderRight: '1px solid #333' }}>
      <h2 style={{ color: '#ff7b00', textAlign: 'center', marginBottom: '30px' }}>MENÚ</h2>
      
      <button onClick={() => setVistaActual('verbos')} style={estiloBoton('verbos')}>Verbos</button>
      <button onClick={() => setVistaActual('carrera')} style={estiloBoton('carrera')}>Carrera</button>
      <button onClick={() => setVistaActual('general')} style={estiloBoton('general')}>General</button>
      
      <div style={{ marginTop: 'auto' }}>
        <button onClick={() => setVistaActual('perfil')} style={estiloBoton('perfil')}>Mi Perfil</button>
      </div>
    </nav>
  )
}