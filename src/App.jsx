import { useState } from "react"
import Menu from "./components/Menu"
import Categorias from "./components/Categorias"
import Dados from "./data/dados"
import MenuItem from "./components/MenuItem"

//OBTEM TODAS AS CATEGORIAS DO MENU(ADICIONANDO O BOTÃO TODOS NO INICIO)
const todasCategorias =["todos",...new Set(Dados.map((item)=>item.categoria))]

function App() {
// HOOK useState = MANIPULA O ESTADO DA VARIAVEL 
const [menuItens,setMenuItens] = useState(Dados);
const [categorias]=useState(todasCategorias);
  return (
    <div className="min-h-screen bg-gray-100 text-gray-700 font-sans flex flex-col">
      <header className="py-12">
        <div>
          <h1>Cardápio Fiap</h1>
        </div>
      </header>
    </div>
  )
}

export default App
