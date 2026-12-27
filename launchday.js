function filterProjects(category, button) {
document.getElementById('grid').className = 'row filter-' + category;
document.querySelector('#filters  .active').classList.remove('active');
button.classList.add('active');
}
function showDetails(button) {
const project = button.parentELement;
document.getElementById('modaltitle').textcontext = project.querySelector('h5').textcontext;
document.getElementById('modalImg').src = project.querySelector('img').src;
document.getElementById('modaldesc').textcontext = button.dataset.desc;
}
const themeBtn = document.getElementById('themeBtn');
function applyTheme(Dark) {
document.body.classList.toggle('dark', dark);
themeBtn.textContent = dark ? 'Light' : 'Dark'