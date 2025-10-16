document.addEventListener('DOMContentLoaded', () => {

    // Memilih elemen DOM sesuai ID dari HTML
    const taskForm = document.getElementById('taskForm');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');

    // FUNGSI 

    // 1. Fungsi untuk membuat elemen list item (li) baru
    function createTaskElement(task) {
        const li = document.createElement('li');

        // Tambahan teks tugas
        const taskText = document.createElement('span');
        taskText.textContent = task.text;
        li.appendChild(taskText);

        // Jika tugas sudah selesai, tambahkan ke 'completed'
        if (task.completed) {
            li.classList.add('completed');
        }

        // Buat tombol hapus
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'x';
        deleteBtn.className = 'delete-btn';
        li.appendChild(deleteBtn);

        return li;
    }

    // 2. Fungsi untuk memuat tugas dari localStorage saat halaman dibuka
    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => {
            const taskElement = createTaskElement(task);
            taskList.appendChild(taskElement);
        });
    }

    // 3. Fungsi untuk menyimpan seluruh tugas ke localStorage
    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('#taskList li').forEach(li => {
            tasks.push({
                text: li.querySelector('span').textContent,
                completed: li.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }


    // EVENT LISTENERS 

    // Event saat form di submit untuk menambah tugas baru
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Mencegah reload halaman
        const taskText = taskInput.value.trim();

        if (taskText) { // Untuk mengambil text input lalu ditampilkan didaftar/taskList
            const newTask = { text: taskText, completed: false };
            const taskElement = createTaskElement(newTask);
            taskList.appendChild(taskElement);
            taskInput.value = ''; // Kosongkan input
            saveTasks(); // Simpan ke localStorage
        }
    });

    // Event saat list di klik (untuk menandai selesai atau menghapus)
    taskList.addEventListener('click', (e) => {
        const clickedElement = e.target;

        // Jika tombol hapus yang diklik
        if (clickedElement.classList.contains('delete-btn')) {
            const li = clickedElement.parentElement;
            taskList.removeChild(li);
            saveTasks(); // Simpan ke localStorage
        }
        // Jika item list (li) atau teksnya yang diklik
        else if (clickedElement.tagName === 'LI' || clickedElement.tagName === 'SPAN') {
            const li = clickedElement.closest('li');
            li.classList.toggle('completed');
            saveTasks(); // Simpan ke localStorage
        }
    });

    // Memuat tugas yang tersimpan saat halaman pertama kali dibuka
    loadTasks();
});