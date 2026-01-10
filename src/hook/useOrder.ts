import { useState } from "react"
import type { OrderItem, MenuItem } from "../types"


export const useOrder = () => {

    //order es de tipo OrderItem
    const [order, setOrder] = useState<OrderItem[]>([])
    const [tip, setTip] = useState(0)

    const addItem = (item: MenuItem) => {

        const itemExist = order.find(OrderItem => OrderItem.id === item.id)

        if(itemExist){
            const updatedOrder = order.map(orderItem => 
                orderItem.id === item.id ? {...orderItem, quantity: orderItem.quantity + 1} : orderItem)
            setOrder(updatedOrder) 
        }else{
            const newItem :OrderItem = {...item, quantity:1}
            setOrder([...order, newItem])
        }
        
    }

    const removeItem = (id: MenuItem['id']) => {
        setOrder(order.filter(item => item.id !== id))
    }

    //Guardar orden -Reinicia la ordern 
    const placeOrder = () => {
        setOrder([])
        setTip(0)
    }

    return {
        order,
        tip,
        setTip,
        addItem,
        
        removeItem,
        placeOrder 
    }
}