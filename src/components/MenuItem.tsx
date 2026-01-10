
import type { MenuItem } from '../types'  //como el archivo se llama index.ts no es necesario agregar el nombre


//Type define el tipo de dato que es item la prop que recibe MenuItem
type MenuItemProps = {
    item: MenuItem,
    addItem: (item: MenuItem) => void
}

export const MenuItem = ({item, addItem} : MenuItemProps) => {

    const {name, price} = item;
  return (
    <button
        className='border-2 border-teal-400 hover:bg-teal-200 w-full p-3 flex justify-between'
        onClick={() => addItem(item)}
    >
      <p>{name}</p>
      <p className='font-black'>{price}</p>
    </button>
  )
}

