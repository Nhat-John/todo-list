const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');
const addBtn = document.getElementById('add-btn');

const editContainer = document.querySelector('.edit-container');
const inputEditBox = document.getElementById('input-edit-box');
const updateBtn = document.getElementById('update-btn');
const deleteAllBtn = document.getElementById('deleteAllBtn');

// Khi người dùng bấm vào nút edit, cần biết task nào đang được sửa, để sau này thay đổi đúng chỗ.
// lưu <li> đang được sửa.
let currentEditTask = null;

const saveData = () => {
    localStorage.setItem('data', listContainer.innerHTML);
}

const addTask = () => {
    if (inputBox.value === '') {
        Swal.fire({
            title: "You must write something!",
            icon: "warning",
            confirmButtonColor: "#ff5945",
        });
    }
    else {
        let li = document.createElement('li');
        li.innerHTML = `${inputBox.value}
            <span onclick="editTask(this)"> 
                <i class="fa-solid fa-pen"></i>
            </span>
            <button>\u00d7</button>`;
        listContainer.appendChild(li);
    }

    inputBox.value = ''; // Reset input
    saveData(); // lưu data vào localStorage

    const data = localStorage.getItem('data');
    console.log(data);
}

const editTask = (element) => {
    // editTask(this) => "this" là đại diện cho thẻ <span> khi click vào
    console.log(element); // Get ra thẻ span

    // Từ <span> lấy ra thẻ cha <li> 
    currentEditTask = element.parentElement; // chính là thẻ <li>

    // Get ra text của <li>
    const taskText = currentEditTask.firstChild.textContent.trim();

    // Gán text vào inputEdit
    inputEditBox.value = taskText;

    // Show edit modal
    editContainer.classList.add('show-modal');

    // focus vào input edit
    inputEditBox.focus();
}

const closeEditTask = () => {
    editContainer.classList.remove('show-modal');
}

const updateTask = () => {
    if (inputEditBox.value === '') {
        Swal.fire({
            title: "You must write something!",
            icon: "warning",
            confirmButtonColor: "#ff5945",
        });
        return;
    }

    currentEditTask.innerHTML = `${inputEditBox.value}
        <span onclick="editTask(this)">
            <i class="fa-solid fa-pen"></i>
        </span>
        <button>\u00d7</button>`;

    closeEditTask();  // Ẩn modal
    saveData();       // Lưu lại vào localStorage
}

const handleItem = (e) => {
    switch (e.target.tagName) {
        case 'LI':
            e.target.classList.toggle('checked');
            saveData();
            break;

        case 'BUTTON':
            Swal.fire({
                title: "Are you sure want to delete?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Yes, delete it!"
            }).then((result) => {
                if (result.isConfirmed) {
                    e.target.parentElement.remove();
                    saveData();
                }
            });
    }
}

listContainer.addEventListener('click', handleItem, false);
addBtn.addEventListener('click', addTask);
updateBtn.addEventListener('click', updateTask);

inputBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter')
        addTask();
})
inputEditBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter')
        updateTask();
})

const showData = () => {
    listContainer.innerHTML = localStorage.getItem('data');
}

showData();