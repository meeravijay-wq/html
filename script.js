function filterprojects(category, button) {
document.getELementById('grid').classname ='row filter' + category;
document.queorySeLector('#filters .active').classlist.remove('active');
button.classlidt.add('active');
function showdetails(button) {
const project = button.parentELement;
document.getELementById('modal title').textcontext =
project.queorySeLector('h5').textcontext;
document.getELementById('modalImg').src = project.queorySeLector('img').src;
document.getELementById('modaldesc').textcontent =button.data.desc;
const themeBtn =document.getELementById('themebtn');
function applyTheme(dark) {
document.body.classlist.toggle('dark', dark);
ThemeBtn.textcontent = dark ? 'light' : 'dark';
}
applyTheme(localStorage.getItem(Theme) === 'dark');
themeBtn.addEventListener('click', function () {
const dark =!document.body.classList.contains('dark');
applyTheme(dark);
localStorage.setItem('theme', dark ? 'dark' : 'light');
});
const MY_EMAIL = 'your.email@example.com';
const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');
form.addEventListener('submit', function (event) {
event.preventDefault();
const nameOk = namebox.value.trim().length >= 2;
const emailOk = emailbox.value.includes('@')
const messageOk = messagebox.value.trim().length >= 10;
nameBox.classList.toggle('is-invalid', !nameOk);
emailBox.classList.toggle('is-invalid', !emailOk);
messageBox.classList.toggle('is-invalid', !messageOk);