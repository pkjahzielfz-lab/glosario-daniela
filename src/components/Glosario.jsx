import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Glosario() {
  const [vocabulario, setVocabulario] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [modoEliminar, setModoEliminar] = useState(false)
  const [seleccionados, setSeleccionados] = useState([])
  const [idEditando, setIdEditando] = useState(null)
  const [espanol, setEspanol] = useState('')
  const [ingles, setIngles] = useState('')
  const [presente, setPresente] = useState('')
  const [pasado, setPasado] = useState('')

  const cargar = async () => {
    const { data } = await supabase.from('vocabulario').select('*').order('created_at', { ascending: false })
    if (data) setVocabulario(data)
  }

  useEffect(() => { cargar() }, [])

  const guardar = async (e) => {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    if (idEditando) await supabase.from('vocabulario').update({ espanol, ingles, presente, pasado }).eq('id', idEditando)
    else await supabase.from('vocabulario').insert([{ espanol, ingles, presente, pasado, user_id: user.id }])
    limpiar(); cargar()
  }

  const limpiar = () => { setIdEditando(null); setEspanol(''); setIngles(''); setPresente(''); setPasado(''); setMostrarFormulario(false) }
  const prepararEdicion = (item) => { setIdEditando(item.id); setEspanol(item.espanol); setIngles(item.ingles); setPresente(item.presente); setPasado(item.pasado); setMostrarFormulario(true) }
  const eliminarUno = async (id) => { if (window.confirm("¿Eliminar?")) { await supabase.from('vocabulario').delete().eq('id', id); cargar() } }

  const manejarEliminar = async () => {
    if (!modoEliminar) setModoEliminar(true)
    else { 
      if (seleccionados.length === 0) { setModoEliminar(false); return }
      if (window.confirm(`¿Eliminar ${seleccionados.length}?`)) { 
        await supabase.from('vocabulario').delete().in('id', seleccionados)
        setSeleccionados([]); setModoEliminar(false); cargar() 
      }
    }
  }

  const filtrado = vocabulario.filter(item => item.espanol.toLowerCase().includes(busqueda.toLowerCase()) || item.ingles.toLowerCase().includes(busqueda.toLowerCase()))

  return (
    // Agregado paddingBottom para que el último registro no se pegue al borde
    <div style={{ paddingBottom: '60px' }}>
      <h1 style={{ color: '#ff7b00', marginBottom: '20px' }}>Gestión de Verbos</h1>
      
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginBottom: '20px' }}>
        {!modoEliminar ? (
          <>
            <button onClick={() => { limpiar(); setMostrarFormulario(true) }} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>+ Nuevo</button>
            <button onClick={manejarEliminar} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#d32f2f', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>Eliminar</button>
          </>
        ) : (
          <>
            <button onClick={manejarEliminar} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#d32f2f', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>Confirmar ({seleccionados.length})</button>
            <button onClick={() => { setModoEliminar(false); setSeleccionados([]) }} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#555', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>Cancelar</button>
          </>
        )}
      </div>

      <input type="text" placeholder="Buscar verbo..." value={busqueda} onChange={e => setBusqueda(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #444', backgroundColor: '#1e1e1e', color: 'white', marginBottom: '20px', outline: 'none' }} />

      {mostrarFormulario && (
        <form onSubmit={guardar} style={{ backgroundColor: '#1e1e1e', padding: '20px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #333' }}>
          <h3 style={{ margin: '0 0 15px 0', color: '#ff7b00' }}>{idEditando ? 'Editar' : 'Agregar'}</h3>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <input type="text" placeholder="Español" value={espanol} onChange={e => setEspanol(e.target.value)} required style={{ flex: 1, padding: '10px', borderRadius: '4px', border: 'none' }} />
            <input type="text" placeholder="Inglés" value={ingles} onChange={e => setIngles(e.target.value)} required style={{ flex: 1, padding: '10px', borderRadius: '4px', border: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
            <input type="text" placeholder="Presente" value={presente} onChange={e => setPresente(e.target.value)} required style={{ flex: 1, padding: '10px', borderRadius: '4px', border: 'none' }} />
            <input type="text" placeholder="Pasado" value={pasado} onChange={e => setPasado(e.target.value)} required style={{ flex: 1, padding: '10px', borderRadius: '4px', border: 'none' }} />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{ flex: 1, padding: '10px', cursor: 'pointer', backgroundColor: '#2196f3', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>Guardar</button>
            <button type="button" onClick={limpiar} style={{ flex: 1, padding: '10px', cursor: 'pointer', backgroundColor: '#555', color: 'white', border: 'none', borderRadius: '4px' }}>Cancelar</button>
          </div>
        </form>
      )}

      {/* Cabecera de columnas */}
      <div style={{ display: 'flex', padding: '10px 15px', backgroundColor: '#1e1e1e', borderRadius: '8px', marginBottom: '10px', fontWeight: 'bold', color: '#ff7b00', borderLeft: '5px solid #ff7b00' }}>
        {modoEliminar && <div style={{ width: '40px' }}></div>}
        <div style={{ flex: 1 }}>Español</div>
        <div style={{ flex: 1 }}>Inglés</div>
        <div style={{ flex: 1 }}>Presente</div>
        <div style={{ flex: 1 }}>Pasado</div>
        <div style={{ width: '150px', textAlign: 'center' }}>Acciones</div>
      </div>

      {/* Tarjetas de datos */}
      <div style={{ display: 'grid', gap: '10px' }}>
        {filtrado.map(item => (
          <div key={item.id} style={{ display: 'flex', alignItems: 'center', backgroundColor: '#1e1e1e', padding: '15px', borderRadius: '8px', borderLeft: '5px solid #333' }}>
            {modoEliminar && <div style={{ width: '40px' }}><input type="checkbox" checked={seleccionados.includes(item.id)} onChange={() => setSeleccionados(prev => prev.includes(item.id) ? prev.filter(i => i !== item.id) : [...prev, item.id])} style={{ width: '18px', height: '18px' }} /></div>}
            <div style={{ flex: 1, color: '#fff' }}>{item.espanol}</div>
            <div style={{ flex: 1, color: '#aaa' }}>{item.ingles}</div>
            <div style={{ flex: 1, color: '#aaa' }}>{item.presente}</div>
            <div style={{ flex: 1, color: '#aaa' }}>{item.pasado}</div>
            {!modoEliminar && (
              <div style={{ width: '150px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                <button onClick={() => prepararEdicion(item)} style={{ padding: '6px 12px', cursor: 'pointer', backgroundColor: '#ff7b00', color: 'white', border: 'none', borderRadius: '4px' }}>Editar</button>
                <button onClick={() => eliminarUno(item.id)} style={{ padding: '6px 12px', cursor: 'pointer', backgroundColor: '#d32f2f', color: 'white', border: 'none', borderRadius: '4px' }}>Borrar</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}