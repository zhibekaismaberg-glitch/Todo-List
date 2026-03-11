/* {
  <li class="task">
    <input type="checkbox" />
    <span>name</span>
    <button>x</button>
  </li> 
}
  */

// preventDefault() - предотвращает перезагрузку страницы при отправке формы
// createElement() - создает новый элемент
// append() - добавляет элемент в конец родительского элемента
// classList.add() - добавляет класс к элементу
// createTask() - функция, которая будет вызываться при клике на кнопку "Add Task"
// setAttribute() - устанавливает атрибут для элемента
// атрибут - это дополнительная информация, которая может быть добавлена к элементу, например, type="checkbox" для input
// Статичное название функции - это название, которое не изменяется.
// Динамичное название функции - это название, которое может изменяться.
// Валидация проверка правильности данных, введенных пользователем, например, проверка на пустое значение в input
// trim() - удаляет пробелы в начале и в конце строки

const inputCreateElement = document.querySelector("#todo-input")
const buttonCreateElement = document.querySelector("#todo-form button");
const todoListElement = document.querySelector("#todo-list");

const createTask = (event) => {
  event.preventDefault()

  if (!inputCreateElement.value.trim) return alert("Введите название задачи")

  const taskElement = document.createElement("li")
  todoListElement.append(taskElement)
  taskElement.classList.add("task")      // <li class="task">

  const checkboxElement = document.createElement("input")
  taskElement.append(checkboxElement)
  checkboxElement.setAttribute("type", "checkbox")  // <input type="checkbox" />

  checkboxElement.addEventListener("change", () => {
  if (checkboxElement.checked) {
    taskElement.classList.add("completed")
    alert("Задача " + nameElement.innerText + " успешно выполнена")
  } else {
    taskElement.classList.remove("completed")
  }
  })

  const nameElement = document.createElement("span")
  taskElement.append(nameElement)
  nameElement.innerText = inputCreateElement.value.trim()  // <span>name</span>
  inputCreateElement.value = "" // очищаем input после добавления задачи

  const deleteElement = document.createElement("button")
  deleteElement.innerText = "x"
  taskElement.append(deleteElement)  // <button>x</button>

  deleteElement.addEventListener("click", () => {
  taskElement.remove()
})
}

buttonCreateElement.addEventListener("click", createTask);