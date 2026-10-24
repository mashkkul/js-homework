const readline = require('readline'); // читаем ввод

const rl = readline.createInterface({ // ввод/вывод
  input: process.stdin,
  output: process.stdout
});
 
// покупка билнтов

function ticketPrice(category) { // функция для того, чтобы выбрать категорию билета
  switch (category) {
    case 1:
      return 300;
    case 2:
      return 500;
    case 3:
      return 900;
    default:
      return 0;
  }
}

function maxTickets(budget, price) {
  let count = 0; // купленные билеты
  let currentSum = 0; // потраченная сумма
  
  while (currentSum + price <= budget) { // прибавляем по билету
    currentSum += price;
    count++;
  }
  
  return count;
}

function printTicketResult(category, budget) {
  const price = ticketPrice(category);
  
  if (price === 0) {
    console.log('неизвестная категория');
    return;
  }
  
  const count = maxTickets(budget, price);
  console.log(`Категория ${category}, билет ${price} руб., бюджет ${budget} руб.: можно купить ${count} шт.`);
}

// доставка заказа
function deliveryPrice(distance, total) { // функция рассчета суммы доставки
  if (total >= 3000) {
    return 0;
  }
  if (distance <= 3) {
    return 0;
  } else if (distance <= 10) {
    return 200;
  } else {
    return 200 + (distance - 10) * 25;
  }
}

function printDelivery(distance, total) {
  const cost = deliveryPrice(distance, total);
  console.log(`Расстояние ${distance} км, заказ ${total} руб.: доставка ${cost} руб.`);
}

// лестница
function printSteps(height) { // строим лестницу, учитывая условия задания
  let builtCount = 0;
  
  for (let i = 1; i <= height; i++) {
    if (i === 4) {
      continue;
    }
    if (i > 10) {
      console.log('Дальше лестница не построена');
      break;
    }
    console.log(`Ступень ${i}`);
    builtCount++;
  }
  
  console.log(`Всего построено: ${builtCount}`);
}

// запуск программы
console.log('Выберите задачу:');
console.log('1 — билетная касса');
console.log('2 — доставка заказа');
console.log('3 — лестница');

rl.question('Ваш выбор: ', (answer) => {
  const choice = Number(answer);

  if (choice === 1) {
    rl.question('Категория билета: ', (catAnswer) => {
      rl.question('Бюджет: ', (budgetAnswer) => {
        printTicketResult(Number(catAnswer), Number(budgetAnswer));
        rl.close();
      });
    });
  } else if (choice === 2) {
    rl.question('Расстояние: ', (distAnswer) => {
      rl.question('Сумма заказа: ', (totalAnswer) => {
        printDelivery(Number(distAnswer), Number(totalAnswer));
        rl.close();
      });
    });
  } else if (choice === 3) {
    rl.question('Высота лестницы: ', (heightAnswer) => {
      printSteps(Number(heightAnswer));
      rl.close();
    });
  } else {
    console.log('такой задачи нет');
    rl.close();
  }
});