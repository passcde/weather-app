      // Load todos on page load
      fetch('/api/todos')
        .then(res => res.json())
        .then(showTodos)

      // Add a new todo
      function addTodo() {
        const text = document.getElementById('todoInput').value
        fetch('/api/todos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text })
        })
          .then(res => res.json())
          .then(todo => {
            document.getElementById('todoInput').value = ''
            loadTodos()
          })
      }

      // Delete a todo
      function deleteTodo(id) {
        fetch('/api/todos/' + id, { method: 'DELETE' })
          .then(res => res.json())
          .then(() => loadTodos())
      }

      // Reload todos
      function loadTodos() {
        fetch('/api/todos')
          .then(res => res.json())
          .then(showTodos)
      }

      // Display todos
      function showTodos(todos) {
        const list = document.getElementById('todoList')
        list.innerHTML = ''
        todos.forEach(t => {
          const li = document.createElement('li')
          li.innerHTML = t.text + ' <button onclick="deleteTodo(' + t.id + ')">X</button>'
          list.appendChild(li)
        })
      }

          const form = document.getElementById("messageForm");
    const input = document.getElementById("messageInput");
    const messagesList = document.getElementById("messages");

    // Submit message
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const message = input.value;

      await fetch("/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });

      input.value = "";
      loadMessages();
    });

    // Load messages
    async function loadMessages() {
      const res = await fetch("/messages");
      const messages = await res.json();
      messagesList.innerHTML = messages.map(m => `<li>${m.text}</li>`).join("");
    }

    loadMessages();