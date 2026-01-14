
import {type Dispatch} from 'react'
import type { OrderActions } from '../reducer/order-reducers';
import type { MenuItem } from '../types'  //como el archivo se llama index.ts no es necesario agregar el nombre


//Type define el tipo de dato que es item la prop que recibe MenuItem
type MenuItemProps = {
    item: MenuItem,
    //dispatch: React.ActionDispatch<[action: OrderActions]>
    dispatch: Dispatch<OrderActions>
}

export const MenuItem = ({item, dispatch} : MenuItemProps) => {

    const {name, price} = item;
  return (
    <button
        className='border-2 border-teal-400 hover:bg-teal-200 w-full p-3 flex justify-between'
        onClick={() => dispatch(
          {type: 'add-item', payload: {item}}
        )}
    >
      <p>{name}</p>
      <p className='font-black'>{price}</p>
    </button>
  )
}

