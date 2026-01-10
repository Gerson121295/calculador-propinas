
//Formato que coloca el signo del dolar en el lado Izquierdo
export const formatCurrency = (quantity: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(quantity)
}



