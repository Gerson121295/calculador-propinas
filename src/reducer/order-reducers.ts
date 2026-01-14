import type { MenuItem, OrderItem } from "../types";


//Acciones del reducer
export type OrderActions =
        { type: 'add-item', payload: { item: MenuItem} }
    |   { type: 'remove-item', payload: {id: MenuItem['id']} }
    |   { type: 'place-order' }
    |   { type: 'add-tip', payload: { value:number } }


// type state
export type OrderState = {
    order: OrderItem[]
    tip: number
}

//Initial state
export const initialState : OrderState ={
    order: [],
    tip:0
}

//Funcion del Reducer
export const orderReducer = (
    state: OrderState = initialState,  //state es de tupo OrderState y se inicializa con initialState
    action: OrderActions
    ) => {  

        //Ejecutar la accion se puede hacer con un Switch Case o if
        if(action.type === 'add-item'){

            const itemExist = state.order.find(orderItem => orderItem.id === action.payload.item.id )
            let order : OrderItem[] = []

            if(itemExist){
                order = state.order.map(orderItem => 
                    orderItem.id === action.payload.item.id ? 
                        {...orderItem, quantity : orderItem.quantity + 1} : orderItem)
                    
            }else{
                const newItem :OrderItem = {
                    ...action.payload.item, 
                    quantity:1
                }
                order = [...state.order, newItem]
                
            }

            return{
                ...state,
                order  //order: order
            }
        }

         if(action.type === 'remove-item'){
            const order = state.order.filter(item => item.id !== action.payload.id)
            return{
                ...state, //copia del state
                order //order: order
            }
        }

         if(action.type === 'place-order'){

            return{
                ...state,
                order: [],
                tip:0
            }
        }

         if(action.type === 'add-tip'){
            const tip = action.payload.value
            return{
                ...state,
                tip
            }
        }


     //Siempre retornar el state  
    return state;
}
