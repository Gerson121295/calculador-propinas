

//Type define el tipo de dato del objeto que se recibe de la DB
export type MenuItem = {
    id: number,
    name: string,
    price: number
}

//Type OrderItem tiene los campos de MenuItem + quantity
export type OrderItem = MenuItem & {
    quantity: number
}

