const usernameInput = document.getElementById('username');
const saveBtn = document.getElementById('save-btn');
const clearBtn = document.getElementById('clear-btn');
const displayName = document.getElementById('display-name');
function showSavedName() {
    const savedName = localStorage.getItem('username');
    if (savedName) {
        displayName.textContent = `Saved Name: ${savedName}`;
    } else {
        displayName.textContent = '';
    }
}

saveBtn.addEventListener('click', () => {
    const name = usernameInput.value.trim();

    if (name) {
        localStorage.setItem('username', name);
        showSavedName();
        usernameInput.value = '';
    } else {
        alert('Please enter a name before saving.');
    }
});
clearBtn.addEventListener('click', () => {
    localStorage.removeItem('username');
    showSavedName();
});

window.addEventListener('DOMContentLoaded', showSavedName);
