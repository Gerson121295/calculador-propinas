


import { useReducer } from 'react';
import { MenuItem } from './components/MenuItem';
import OrderContent from './components/OrderContent';
import OrdersTotal from './components/OrdersTotal';
import { TipPercentageForm } from './components/TipPercentageForm';
import { menuItems } from './data/db';
import { initialState, orderReducer } from './reducer/order-reducers';

function App() {

  //Obtener las funciones y estados mediante orderReducer
  const [state, dispatch] = useReducer(orderReducer, initialState);

  return (
    <>
     <header 
      className="bg-teal-400 py-5"
     >
      <h1 className="text-center text-4xl font-black">Calculadora de Propinas y Consumo</h1>
     </header>

     <main
     className="max-w-7xl mx-auto py-20 grid md:grid-cols-2" //mt o pt = margin top o padding top - Mediaqueri responsive:grid md: 
     >
      <div className='p-5'>
        <h2 className='text-4xl font-black'>Menú</h2>

        <div className='space-y-3 mt-10'>
        {menuItems.map(item => (
          <MenuItem
            key={item.id}
            item={item}
            dispatch={dispatch}
          />
        ))}
        </div>
      </div>
      <div 
        className='border border-dashed border-slate-300 p-5 rounded-lg space-y-10'
      >
        {
          state.order.length > 0 ? (
            <>
              <OrderContent
                order={state.order}
                dispatch = {dispatch }
              />

              <TipPercentageForm
                dispatch={dispatch}
                tip={state.tip}
              />

              <OrdersTotal 
                order={state.order}           
                 tip={state.tip}
                dispatch = {dispatch}
              />
            </>  
          ) 
          :(
            <p className="text-center">La orden esta vacia</p>
          ) 
        }

      </div>
     </main>
    </>
  )
}

export default App
