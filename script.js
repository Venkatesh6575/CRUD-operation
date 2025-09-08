

  let users = [];
        let editIndex = -1;

        const form = document.getElementById('userForm');
        const usernameInput = document.getElementById('username');
        const emailInput = document.getElementById('email');
        const numberInput = document.getElementById('number');
        const tbody = document.querySelector('#userTable tbody');
        const addButton = document.getElementById('clr');

  addButton.addEventListener('click', function() {
    if (addButton.style.backgroundColor === 'green') {
      // set back to normal
      addButton.style.backgroundColor = '';
      addButton.style.color = '';
    } else {
      // set to green
      addButton.style.backgroundColor = 'green';
      addButton.style.color = 'white';
    }
  });
        
        
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = usernameInput.value;
            const email = emailInput.value;
            const number = numberInput.value;

            if (editIndex === -1) {
                users.push({ name, email, number });
            } else {
                users[editIndex] = { name, email, number };
                editIndex = -1;
                form.querySelector('button').textContent = 'Add User';
        
                document.getElementById('clr').classList.remove('update')
            }

            form.reset();
            renderTable();
        });

    
        function renderTable() {
            tbody.innerHTML = '';
            users.forEach((user, index,) => {
                const row = `<tr>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.number}</td>
          <td>
            <button class="edit-btn" onclick="editUser(${index})">Edit</button>
            <button class="delete-btn" onclick="deleteUser(${index})">Delete</button>
          </td>
        </tr>`;
                tbody.innerHTML += row;
            });
        }

        
        function editUser(index) {
            usernameInput.value = users[index].name;
            emailInput.value = users[index].email;
            numberInput.value = users[index].number;
            editIndex = index;
            document.getElementById('clr').classList.add('update');
            form.querySelector('button').textContent = 'Update User';
               



        }

        
        function deleteUser(index) {
            if (confirm('Are you sure you want to delete this user?')) {
                users.splice(index, 1);
                renderTable();
            }
        }

        window.editUser = editUser;
        window.deleteUser = deleteUser;