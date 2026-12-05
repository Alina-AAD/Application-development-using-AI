// Тип DeliveryMethod со значениями "pickup" | "courier".

type DeliveryMethod = "pickup" | "courier"

//Интерфейс Order с полями заказа.
// Название Цена Количество Получение Срочность

interface Order {
    title: string
    price: number
    quantity: number
    delivery: DeliveryMethod
    isUrgent: boolean
}

// Функция calculateOrder(order: Order). 
// Она возвращает объект с четырьмя числовыми полями: 
// подытогом, стоимостью доставки, доплатой за срочность и итогом. 
// TypeScript может вывести тип возвращаемого значения из кода, явная аннотация не обязательна.

function calculateOrder(order: Order){
    const subtotal = order.price * order.quantity
    const deliveryCost = order.delivery === "courier" ? 300 : 0
    const urgencyCost = order.isUrgent ? 500 : 0
    const total = subtotal + deliveryCost + urgencyCost
    return { subtotal, deliveryCost, urgencyCost, total }
}

//Функция printOrder(order: Order): void. 
// Она печатает расчёт заказа.

function printOrder(order: Order): void {
    const result = calculateOrder(order)
    console.log(`${order.title} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyCost} | итого: ${result.total}`)
}

const order1: Order = {
    title: "Набор стикеров",
    price: 250,
    quantity: 4,
    delivery: "pickup",
    isUrgent: false
}

const order2: Order = {
    title: "Футболка",
    price: 1200,
    quantity: 2,
    delivery: "courier",
    isUrgent: true
}

// Вызываем функцию печати
printOrder(order1)
printOrder(order2)
