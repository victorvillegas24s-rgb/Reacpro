import api from '../api/axios'

export const authService = {
  // Backend: POST /api/usuarios/login (baseURL + 'login')
  login(usuario, password) {
    return api.post('login', { usuario, password })
  },
}

export const carService = {
  getAll() {
    return api.get('/api/carros/lista_carros')
  },
  create({ marca, modelo }) {
    return api.post('/api/carros/nuevo_carro', { marca, modelo })
  },
  delete(id) {
    return api.delete(`/api/carros/eliminar_carro/${id}`)
  },
}


