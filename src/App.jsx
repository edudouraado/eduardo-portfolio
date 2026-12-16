import { Pagina } from './componentes/Pagina'
import { Contato } from './secoes/Contato'
import { Experiencia } from './secoes/Experiencia'
import { Projetos } from './secoes/Projetos'
import { Sobre } from './secoes/Sobre'
import { Topo } from './secoes/Topo'
import { Vaga } from './secoes/Vaga'

const LINKS = [
  { texto: 'Sobre', href: '#sobre' },
  { texto: 'Experiência', href: '#experiencia' },
  { texto: 'Projetos', href: '#destaques' },
  { texto: 'Contato', href: '#contato' },
]

export default function App() {
  return (
    <Pagina inicio="#topo" links={LINKS}>
      <Topo />
      <Sobre />
      <Experiencia />
      <Vaga />
      <Projetos />
      <Contato />
    </Pagina>
  )
}
