function mbNavToggleSidebar() {
    const sidebar = document.getElementById('mbNavSidebar');
    sidebar.classList.toggle('open');
}

// Dropdown toggle logic
function mbNavToggleDropdown(event) {
    event.preventDefault();
    const parentLi = event.target.closest('.mb-nav-has-dropdown');
    parentLi.classList.toggle('open');
}