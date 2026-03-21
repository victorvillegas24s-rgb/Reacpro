import api from '../api/axios'

export const authService = {
  login(usuario, password) {
    return api.post('api/usuarios/login', { usuario, password })
  },
}

export const carService = {
  getAll() {
    return api.get('/api/carros/lista_carros')
  },
  create({ marca, modelo }) {
    return api.post('/api/carros/nuevo_carro', { marca, modelo })
  },
  // PUT /api/carros/marca_modelo/:id
  update(id, data) {
    return api.put(`/api/carros/marca_modelo/${id}`, data)
  },
  delete(id) {
    return api.delete(`/api/carros/eliminar_carro/${id}`)
  },
}
