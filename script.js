const list = document.querySelector(".shopping-list")
const newItem = document.getElementById("new-item")
const btn = document.getElementById("btn")
const error = document.getElementById("error")
const eraseMessage = document.querySelector(".erase-message")

newItem.addEventListener("input", () => {
  const hasCharactersRegex = /\d+/g
  newItem.value = newItem.value.replace(hasCharactersRegex, "")
})

btn.addEventListener("click", function (event) {
  event.preventDefault()

  const text = newItem.value.trim()

  if (text === "") {
    alert("Campo vazio, favor digitar um item válido!")
    return
  }

  const li = document.createElement("li")
  li.classList.add("item")

  li.innerHTML = `
    <input type="checkbox" />
    <span>${text}</span>
    <button class="delete">
      <img src="assets/icon-delete.svg" alt="" />
    </button>
  `

  list.appendChild(li)

  newItem.value = ""
})

list.addEventListener("click", function (event) {
  if (event.target.closest(".delete")) {
    const itemToRemove = event.target.closest(".item")
    itemToRemove.remove()
    error.style.display = "flex"
  }
})

eraseMessage.addEventListener("click", function () {
  error.style.display = "none"
})
