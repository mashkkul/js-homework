let sourceJson = `{
    "event": {
        "title": "Ночь в музее",
        "date": "15 ноября, 18:30",
        "place": "Музей космонавтики",
        "description": "Вечерняя программа для всех любителей космоса.",
        "meeting": "Сбор: 18:30. Начало: 19:00."
    },
    "services": [
        { "id": "guide", "title": " Экскурсия с гидом ", "price": 500 },
        { "id": "audio", "title": "Аудиогид", "price": 250 },
        { "id": "catalog", "title": "Каталог выставки ", "price": 350 }
    ]
}`;

let data;

try {
    data = JSON.parse(sourceJson);
} catch (e) {
    let dataErrorEl = document.querySelector('#data-error');
    dataErrorEl.innerHTML = 'Ошибка данных.';
    dataErrorEl.hidden = false;
    document.querySelector('#service-form').hidden = true;
}

if (data && data.event) {
    document.querySelector('#event-title').innerText = data.event.title;
    document.querySelector('#event-date').innerText = data.event.date;
    document.querySelector('#event-place').innerText = data.event.place;
    document.querySelector('#event-description').innerText = data.event.description;
}

const showProgramBtn = document.querySelector('#show-program');
const programDiv = document.querySelector('#program');

showProgramBtn.addEventListener('click', function() {
    programDiv.innerHTML = data.event.meeting;
    programDiv.hidden = false;
});

function buildReport(services, guideChecked, audioChecked, catalogChecked) {
    const checks = [guideChecked, audioChecked, catalogChecked];
    
    const filteredServices = services.filter((item, index) => checks[index]);
    
    const items = filteredServices.map(service => {
        const { title, price } = service;
        return {
            title: title.trim(),
            price: price
        };
    });

    const total = items.reduce((sum, item) => sum + item.price, 0);
    const count = items.length;

    return {
        count: count,
        total: total,
        items: items
    };
}

const serviceForm = document.querySelector('#service-form');
const choiceErrorDiv = document.querySelector('#choice-error');
const resultDiv = document.querySelector('#result');
const reportJsonDiv = document.querySelector('#report-json');

serviceForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const guideChecked = document.querySelector('#guide').checked;
    const audioChecked = document.querySelector('#audio').checked;
    const catalogChecked = document.querySelector('#catalog').checked;

    if (!guideChecked && !audioChecked && !catalogChecked) {
        choiceErrorDiv.innerHTML = 'Выберите хотя бы одну услугу.';
        choiceErrorDiv.hidden = false;
        resultDiv.hidden = true;
        reportJsonDiv.hidden = true;
        return;
    }

    choiceErrorDiv.hidden = true;

    const report = buildReport(data.services, guideChecked, audioChecked, catalogChecked);

    let itemsHtml = report.items.map(item => item.title).join('<br>');
    resultDiv.innerHTML = `Выбрано услуг: ${report.count}<br>Итого: ${report.total} руб.<br>${itemsHtml}`;
    resultDiv.hidden = false;

    const jsonString = JSON.stringify(report);
    const parsedBack = JSON.parse(jsonString);
    reportJsonDiv.innerHTML = JSON.stringify(parsedBack);
    reportJsonDiv.hidden = false;
});