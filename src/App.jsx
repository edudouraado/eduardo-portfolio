import { Pagina } from './componentes/Pagina'
import { Contato } from './secoes/Contato'
import { Projetos } from './secoes/Projetos'
import { Topo } from './secoes/Topo'
import { Trajetoria } from './secoes/Trajetoria'
import { Vaga } from './secoes/Vaga'

const LINKS = [
  { texto: 'Projetos', href: '#projetos' },
  { texto: 'Trajetória', href: '#trajetoria' },
  { texto: 'Contato', href: '#contato' },
]

export default function App() {
  return (
    <Pagina inicio="#topo" links={LINKS}>
      <Topo />
      <Vaga />
      <Projetos />
      <Trajetoria />
      <Contato />
    </Pagina>
  )
}
