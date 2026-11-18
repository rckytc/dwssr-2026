import getHomeViewModel from './home.service.js'

export default function renderHome(req, res){
  //cargando el viewModel
  const viewModel = getHomeViewModel()
  //entreando la vista
  res.render('index',viewModel)
}