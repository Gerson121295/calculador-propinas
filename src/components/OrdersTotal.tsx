import { useCallback,  type Dispatch  } from "react"
import type { OrderItem } from "../types"
import { formatCurrency } from "../helpers"
import type { OrderActions } from "../reducer/order-reducers"

type OrdersTotalProps  = {
    order: OrderItem[],
    tip: number,
    dispatch: Dispatch<OrderActions>
}

const OrdersTotal = ({order, tip, dispatch}:OrdersTotalProps ) => {

//  useMemo → Memoriza valores   -   useCallback → Memoriza funciones
/*
 useMemo se usa para memorizar el resultado de una expresión o cálculo, 
 evitando recomputaciones innecesarias, mientras que useCallback memoriza la función en sí, 
 evitando que se redefina en cada render. Aunque se parecen porque ambos optimizan renders,
  no son intercambiables: uno guarda valores y el otro guarda funciones.
 */

    //useMemo useMemo((), [dependencia]) - hace que se ejecute cuando cambie la dependencia -> order
/*     const subtotalAmount = useMemo( () => 
        order.reduce((total, item) => 
            total + (item.price * item.quantity ), 0), [order]
    ) */

    //se ejecuta(subtotalAmount * tip) cuando cambie tip o order
    //const tipAmount = useMemo(() => subtotalAmount * tip, [tip, order])
    //const totalAmount = useMemo(() => subtotalAmount + tipAmount, [tip, order])
    

    //Otra forma de hacer que se ejecute dependiendo de una dependencia es useCallback
    const subtotalAmount = useCallback( () => 
        order.reduce((total, item) => 
            total + (item.price * item.quantity ), 0), [order])
    const tipAmount = useCallback(() => subtotalAmount() * tip, [tip, subtotalAmount])
    const totalAmount = useCallback(() => subtotalAmount() + tipAmount(), [subtotalAmount, tipAmount])


  return (
    <>
    <div
        className="space-y-3"
    >
        <h2 className="font-black text-2xl">
            Totales y Propinas:
        </h2>
        <p>Subtotal a pagar: {''} 
            <span className="font-bold">
                {
                    //formatCurrency(subtotalAmount) //usa useMemo
                     formatCurrency(subtotalAmount()) //usa useCallback
                }
            </span>
        </p>
        <p>Propina: {''} 
            <span className="font-bold">
                {
                    //formatCurrency(tipAmount) //usa useMemo
                    formatCurrency(tipAmount()) //usa useCallback
                }
            </span>
        </p>
        <p>Total a pagar: {''} 
            <span className="font-bold">
                {
                 //formatCurrency(totalAmount) //usa useMemo
                 formatCurrency(totalAmount()) //usa useCallback
                }
            </span>
        </p>

    </div>

    <button
        className="w-full bg-black p-3 uppercase text-white font-bold mt-10 disabled:opacity-10"
        disabled={totalAmount() === 0}
        onClick={() => dispatch(
            {type:'place-order'}
        ) }
    >
        Total a Pagar
    </button>
      
    </>
  )
}

export default OrdersTotal
