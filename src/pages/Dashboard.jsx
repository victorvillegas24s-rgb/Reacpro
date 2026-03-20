import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Alert from '../components/Alert'
import Modal from '../components/Modal'
import { carService } from '../services/apiService'

export default function Dashboard() {
  const navigate = useNavigate()
  const [carros, setCarros] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCarro, setEditingCarro] = useState(null)
  const [marca, setMarca] = useState('')
  const [modelo, setModelo] = useState('')
  const [alert, setAlert] = useState(null)
  const [loading, setLoading] = useState(true)

  const loadCarros = async () => {
    try {
      const { data } = await carService.getAll()
      setCarros(Array.isArray(data) ? data : [])
    } catch (error) {
      setAlert({ type: 'error', message: 'Error al cargar carros' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCarros()
  }, [])

  const openModalAgregar = () => {
    setEditingCarro(null)
    setMarca('')
    setModelo('')
    setModalOpen(true)
  }

  const openModalEditar = (car) => {
    setEditingCarro(car)
    setMarca(car.marca || '')
    setModelo(car.modelo || '')
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingCarro(null)
    setMarca('')
    setModelo('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingCarro) {
        await carService.update(editingCarro.id, { marca, modelo })
        setAlert({ type: 'success', message: 'Carro actualizado correctamente' })
      } else {
        await carService.create({ marca, modelo })
        setAlert({ type: 'success', message: 'Carro agregado correctamente' })
      }
      closeModal()
      loadCarros()
    } catch (error) {
      setAlert({
        type: 'error',
        message: editingCarro ? 'Error al actualizar carro' : 'Error al agregar carro',
      })
    }
  }

  const handleEliminar = async (id) => {
    if (!confirm('¿Eliminar este carro?')) return
    try {
      await carService.delete(id)
      setAlert({ type: 'success', message: 'Carro eliminado' })
      loadCarros()
    } catch (error) {
      setAlert({ type: 'error', message: 'Error al eliminar' })
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-slate-100">
      {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Dashboard - Carros</h1>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-600 px-4 py-2 text-sm hover:bg-slate-800"
          >
            Cerrar sesión
          </button>
        </div>

        <div className="mb-4 flex justify-end">
          <button
            type="button"
            onClick={openModalAgregar}
            className="rounded-lg bg-blue-600 px-4 py-2 font-medium hover:bg-blue-500"
          >
            Agregar
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
          <table className="min-w-full">
            <thead className="bg-slate-800">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Marca</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Modelo</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-slate-300">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {loading ? (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-slate-400">
                    Cargando...
                  </td>
                </tr>
              ) : carros.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-slate-400">
                    No hay carros
                  </td>
                </tr>
              ) : (
                carros.map((car) => (
                  <tr key={car.id} className="hover:bg-slate-800/50">
                    <td className="px-4 py-3">{car.marca}</td>
                    <td className="px-4 py-3">{car.modelo}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openModalEditar(car)}
                        className="mr-2 rounded border border-slate-600 px-2 py-1 text-sm text-slate-300 hover:bg-slate-800"
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEliminar(car.id)}
                        className="rounded border border-rose-700/50 px-2 py-1 text-sm text-rose-300 hover:bg-rose-900/30"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={closeModal} title={editingCarro ? 'Editar Carro' : 'Agregar carro'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="marca" className="mb-1 block text-sm text-slate-300">
              Marca
            </label>
            <input
              id="marca"
              type="text"
              required
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-100"
            />
          </div>
          <div>
            <label htmlFor="modelo" className="mb-1 block text-sm text-slate-300">
              Modelo
            </label>
            <input
              id="modelo"
              type="text"
              required
              value={modelo}
              onChange={(e) => setModelo(e.target.value)}
              className="w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-slate-100"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closeModal}
              className="rounded-lg border border-slate-600 px-4 py-2 hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-500">
              {editingCarro ? 'Actualizar' : 'Guardar'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
