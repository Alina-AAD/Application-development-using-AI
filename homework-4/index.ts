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

//Добавьте функцию validateOrder(order: Order): string | null. 
// Она возвращает null для корректного заказа и текст причины для некорректного. 
// Реализуйте её без any.

function validateOrder(order: Order): string | null {
    // Проверка названия (пустая строка или строка из пробелов)
    if (order.title.trim() === '') {
        return 'название не может быть пустым';
    }

    // Проверка цены (должна быть конечным числом и неотрицательной)
    if (!Number.isFinite(order.price) || order.price < 0) {
        return 'цена должна быть неотрицательным конечным числом';
    }

    // Проверка количества (должно быть целым числом > 0)
    if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
        return 'количество должно быть целым числом больше 0';
    }

    return null; // Если все проверки пройдены — ошибок нет
}

//Функция printOrder(order: Order): void. 
// Она печатает расчёт заказа.
//  printOrder(order: Order): void: она сначала запускает проверку. 
// Для корректного заказа функция печатает расчёт, 
// а для некорректного – только ошибку.

function printOrder(order: Order): void {
    const error = validateOrder(order);
    
    if (error !== null) {
        // Если есть ошибка — печатаем только её
        console.log(`Ошибка заказа «${order.title}»: ${error}`);
        return;
    }
    
    // Если ошибок нет — считаем и печатаем
    const result = calculateOrder(order);
    console.log(`${order.title} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyCost} | итого: ${result.total}`);
}

// заказы 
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

// Добавьте два ошибочных заказа: «Значок» и «Плакат».

const order3: Order = {
    title: "Значок",
    price: 150,
    quantity: 0, // Ошибка: количество равно 0
    delivery: "pickup",
    isUrgent: false
}

const order4: Order = {
    title: "Плакат",
    price: -100, // Ошибка: отрицательная цена
    quantity: 1,
    delivery: "courier",
    isUrgent: false
}

// Вызываем функцию печати
printOrder(order1)
printOrder(order2)
printOrder(order3)
printOrder(order4)