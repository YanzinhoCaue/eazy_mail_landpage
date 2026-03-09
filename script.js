document.documentElement.classList.add('js');

const themeButton = document.getElementById('theme-toggle');
const storageKey = 'eazy-mail-theme';

const getPreferredTheme = () => {
	const savedTheme = localStorage.getItem(storageKey);
	if (savedTheme === 'light' || savedTheme === 'dark') {
		return savedTheme;
	}
	return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const setTheme = (theme) => {
	document.body.setAttribute('data-theme', theme);
	const isDark = theme === 'dark';
	themeButton.textContent = isDark ? '🌙 Escuro' : '☀️ Claro';
	themeButton.setAttribute('aria-pressed', String(!isDark));
	themeButton.setAttribute('title', isDark ? 'Tema atual: escuro' : 'Tema atual: claro');
};

let currentTheme = getPreferredTheme();
setTheme(currentTheme);

themeButton.addEventListener('click', () => {
	currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
	setTheme(currentTheme);
	localStorage.setItem(storageKey, currentTheme);
});
