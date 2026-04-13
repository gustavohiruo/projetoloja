
const Categorias = ({categorias,filtroItems}) => {

const produtos = (categoria)=>{
    switch(categoria.tolowerCase()){
        case "gamer":
            return;
        case "aventura":
            return;
        case "acao":
            return;
        default:
            return null;
    }

}

  return (
    <nav>
        {categorias.map((categoria,index)=>(
            <button
                key= {index}
                onClick={()=>filtroItems(categoria)}
            >
                {produtos(categoria)}
                {categoria}
            </button>
        ))}
    </nav>
  )
}

export default Categorias