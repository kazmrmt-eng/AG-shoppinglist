document.addEventListener('DOMContentLoaded', () => {
    const itemInput = document.getElementById('itemInput');
    const addButton = document.getElementById('addButton');
    const shoppingList = document.getElementById('shoppingList');

    // 保存されたリストを読み込む
    loadList();

    // 追加ボタンクリック時
    addButton.addEventListener('click', addItem);

    // エンターキーでも追加できるようにする
    itemInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addItem();
        }
    });

    function addItem() {
        const text = itemInput.value.trim();
        if (text === '') return; // 空文字なら何もしない

        createListItem(text);
        saveList();

        itemInput.value = ''; // 入力欄をクリア
        itemInput.focus();
    }

    function createListItem(text, isCompleted = false) {
        const li = document.createElement('li');
        if (isCompleted) {
            li.classList.add('completed');
        }

        const span = document.createElement('span');
        span.textContent = text;
        span.style.flex = '1';
        span.style.cursor = 'pointer';
        
        // テキストクリックで完了/未完了を切り替え
        span.addEventListener('click', () => {
            li.classList.toggle('completed');
            saveList();
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '&times;';
        deleteBtn.className = 'delete-btn';
        deleteBtn.title = '削除';
        
        // 削除ボタンクリック時
        deleteBtn.addEventListener('click', () => {
            li.style.transform = 'translateX(10px)';
            li.style.opacity = '0';
            setTimeout(() => {
                li.remove();
                saveList();
            }, 300); // アニメーション後に削除
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        shoppingList.appendChild(li);
    }

    function saveList() {
        const items = [];
        shoppingList.querySelectorAll('li').forEach(li => {
            items.push({
                text: li.querySelector('span').textContent,
                completed: li.classList.contains('completed')
            });
        });
        localStorage.setItem('shoppingList', JSON.stringify(items));
    }

    function loadList() {
        const saved = localStorage.getItem('shoppingList');
        if (saved) {
            const items = JSON.parse(saved);
            items.forEach(item => {
                createListItem(item.text, item.completed);
            });
        }
    }
});
