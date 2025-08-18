export const initialStore=()=>{
  return{
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ],
    navesFavoritas: [],
    planetasFavoritos:[] 
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_task':

      const { id,  color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
      case 'nave_favorita_añadida':

        let navesMetidas = []

        if(store.navesFavoritas.includes(action.payload)){
          navesMetidas = store.navesFavoritas.filter((nave)=> nave != action.payload)
        }else{
          navesMetidas = [...store.navesFavoritas, action.payload]
        }
        return {
        ...store,
        navesFavoritas: navesMetidas
      };
      case 'planeta_favorita_añadida':

        let planetasMetidas = []

        if(store.planetasFavoritos.includes(action.payload)){
          planetasMetidas = store.planetasFavoritos.filter((planeta)=> planeta != action.payload)
        }else{
          planetasMetidas = [...store.planetasFavoritos, action.payload]
        }
        return {
        ...store,
        planetasFavoritos: planetasMetidas
      };
    default:
      throw Error('Unknown action.');
  }    
}
