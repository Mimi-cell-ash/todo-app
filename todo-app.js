const inputState = document.querySelector(".todo-input");
const saveState = document.querySelector(".save-btn");
const listCard = document.querySelector(".list-card");
const emptyText = document.querySelector(".empty"); 
const resetState = document.querySelector(".reset-btn");

function displayNotification(message){
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.className = "notification";

  document.body.appendChild(notification);

  setTimeout(() =>{
    notification.remove();
  }, 1500);
}

saveState.addEventListener("click", function () {
  const value = inputState.value.trim();

  if (value === "") return;

  saveState.classList.add("loading");

  setTimeout(function () {
    saveState.classList.remove("loading");

    const wrapper = document.createElement("div");
    wrapper.className = "todo-item-wrapper";

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";

    checkBox.addEventListener("change", function(){
      if(checkBox.checked){
        displayNotification("✅ Todo completed successfully");
        wrapper.remove()

        if(listCard.querySelectorAll(".todo-item-wrapper").length === 0){
          listCard.style.display = "none";
          emptyText.style.display = "block";
          resetState.style.display = "none";
        }
      }

    })

    const todo = document.createElement("div");
    todo.className = "todo-item";
    todo.textContent = value;


    const editButton = document.createElement("button");
    editButton.textContent = "✏️";
    editButton.className = "edit-btn";

    let isEditing = false;
    let originalText = "";

editButton.addEventListener("click", function () {
  if (!isEditing) {
    deleteButton.textContent = "Cancel";
    todo.contentEditable = "true";
    originalText = todo.textContent;
    todo.focus();
    editButton.textContent = "💾 Save";
    isEditing = true;
  } else {
    todo.contentEditable = "false";
    editButton.textContent = "✏️";
    deleteButton.textContent = "🗑️";
    isEditing = false;

    displayNotification(" 👍 Todo edited successfully");
  }
 
});

const deleteButton = document.createElement("button");
    deleteButton.textContent = "🗑️";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", function () {
  if (isEditing) {
    todo.textContent = originalText;
    todo.contentEditable = "false";
    isEditing = false;

    editButton.textContent = "✏️";
    deleteButton.textContent = "🗑️";
    return;
  }

  wrapper.remove();

  if (listCard.querySelectorAll(".todo-item-wrapper").length === 0) {
    listCard.style.display = "none";
    emptyText.style.display = "block";
    

  }
});

resetState.addEventListener("click", function(){
  listCard.innerHTML = "";
  listCard.style.display = "none";
  emptyText.style.display = "block";
  resetState.style.display = "none";

  displayNotification("🧹All todos cleared");
});

    wrapper.appendChild(checkBox);
    wrapper.appendChild(todo);
    wrapper.appendChild(editButton);
    wrapper.appendChild(deleteButton);

    listCard.appendChild(wrapper);

    listCard.style.display = "block";
    emptyText.style.display = "none";
    resetState.style.display = "inline-block";

    inputState.value = "";
  }, 1500);
});

