const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const selection = document.getElementById('filter');
function loadDefaultTodos() {
    const defaultTodos = [
        { text: 'Flutter разработчик\nЗанимался разработкой с нуля мобильного приложения и web для агрокомпании\nОбязанности:\n- рефакторинг кода;\n- разработка авторизации;\n- разработка всех фич;\n- взаимодействие с DevOps для реализации фичи с Backup (восстановление удаленныхданных),\n- разработка доступов к данным пользователей (огранизатор, админ, пользователь),\n- разработка фичи администрирования, где администратор какой-либо организации могуправлять пользователями (предоставлять доступ к созданию/редактирования записей),\n- добавление режима мобильного приложения для работы оффлайн (offline-first).Достижения:\n- за короткий пережуток времени сделал полное работающее веб-приложение на основефункционала из мобильного, что помогло компании получить оплату в более ранние сроки\n- улучшил perfomance приложения путем изменения работы поиска и создания своих компонентов (вместо библиотечных)\nСтэк: Flutter, BloC, sharedPreferences, Firebase, go_router, , Riverpod, rxDart, intl, dartz,table_calendar, get_it', datetime: '1/2/2026 10:30:00' },
        { text: 'Хоккейное приложение для скаутов\nЗанимался разработкой веб приложения для хоккейных скаутов\nОбязанности:\n- рефакторинг кода;\n- разработка основных модулей приложения;\n- создание полностью работающее веб приложения, используя уже готовый ранее функционал из мобильного приложения;\n- доработка мобильного приложения;\n- создание полностью своих анимации без использования сторонних библиотек;\n- разработка локализации приложения.\nДостижения:\n- за короткий пережуток времени сделал полное работающее веб-приложение на основе функционала из мобильного, что помогло компании получить оплату в более ранние сроки\nСтэк: WebSocket, rxDart, sqflite, go_router, get_it, sharedPreferences, security_storage, BLoC, ChangeNotifier, intl, dartz, animation', datetime: '4/2/2026 09:20:15' },
        { text: 'Корпоративный мессенджер\nПо настоящее время разрабатываю корпоративный мессенджер:\nОбязанности:\n- рефакторинг кода;\n- создание своих плагинов для решения проблем определенных платформ, которые не реализованы флаттером (windows, linux, macos);\n- добавление новых фич;\n- улучшение производительности путем изменения логики прочитанности сообщений в комнатах;\n- реализация фичи с моими заметками (избранное как в тг);\n- изменение логики отправки медиа файлов и пдф файлов;\n- полный перевод проекта на новый клиент для улучшения скорости работы с http запросами и решения проблемы на windows с сертификатами;\n- решения проблемы с синхронизацией при смене позиции флага прочитанности сообщений в комнате.\nДостижения:\n- Пока нет :)\nСтек: Flutter, MVP, Clean architecture и огромное количество другого :)', datetime: '5/2/2026 11:45:30' }];

    defaultTodos.forEach(todo => {
        const todoItem = createTodoItem(todo.text, todo.datetime);
        todoList.appendChild(todoItem);
    });
}
function createTodoItem(text, datetime) {
    const todoItem = document.createElement('li');
    todoItem.className = 'todo-item';

    const timestampSpan = document.createElement('span');
    timestampSpan.className = 'timestamp';
    timestampSpan.textContent = datetime;

    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text';
    textSpan.textContent = text;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Удалить';
    deleteBtn.onclick = function () {
        todoItem.remove();
    };

    todoItem.appendChild(textSpan);
    todoItem.appendChild(timestampSpan);
    todoItem.appendChild(deleteBtn);

    return todoItem;
}

function addTodo() {
    const todoText = todoInput.value.trim();

    if (todoText === '') {
        alert('Пожалуйста, введите задачу!');
        return;
    }

    var currentdate = new Date();
    var datetime = currentdate.getDate() + "/"
        + (currentdate.getMonth() + 1) + "/"
        + currentdate.getFullYear() + " "
        + currentdate.getHours() + ":"
        + currentdate.getMinutes() + ":"
        + currentdate.getSeconds();

    const todoItem = document.createElement('li');
    todoItem.className = 'todo-item';
    const timestampSpan = document.createElement('span');
    timestampSpan.className = 'timestamp';
    timestampSpan.textContent = datetime;
    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text';
    textSpan.textContent = todoText;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Удалить';
    deleteBtn.onclick = function () {
        todoItem.remove();
    };

    todoItem.appendChild(textSpan);
    todoItem.appendChild(timestampSpan);

    todoItem.appendChild(deleteBtn);
    todoList.prepend(todoItem);

    todoInput.value = '';
    todoInput.focus();
}
function filterTodos() {
    const filterValue = selection.value;
    const todoItems = Array.from(document.querySelectorAll('.todo-item'));

    todoItems.forEach(item => {
        if (filterValue === 'fromLowToBig') {
            todoItems.sort((a, b) => {
                const dateA = getDateFromItem(a);
                const dateB = getDateFromItem(b);
                return dateA.getTime() - dateB.getTime();
            });

            todoItems.forEach((item, index) => {
                item.style.order = index;
            });
        } else if (filterValue === 'fromBigToLow') {
            todoItems.sort((a, b) => {
                const dateA = getDateFromItem(a);
                const dateB = getDateFromItem(b);
                return dateB.getTime() - dateA.getTime();
            });

            todoItems.forEach((item, index) => {
                item.style.order = index;
            });
        }
    });
}
function getDateFromItem(item) {
    const date = item.querySelector('.timestamp').textContent;
    const timeAndDateParts = date.split(' ');
    const dateParts = timeAndDateParts[0].split('/');

    const day = parseInt(dateParts[0], 10);
    const month = parseInt(dateParts[1], 10) - 1;
    const year = parseInt(dateParts[2], 10);
    const timeParts = timeAndDateParts[1].split(':');
    const hours = parseInt(timeParts[0], 10);
    const minutes = parseInt(timeParts[1], 10);
    const seconds = parseInt(timeParts[2], 10);

    return new Date(year, month, day, hours, minutes, seconds);
}
addBtn.addEventListener('click', addTodo);
selection.addEventListener('change', filterTodos);
todoInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});
loadDefaultTodos();
todoInput.focus();
