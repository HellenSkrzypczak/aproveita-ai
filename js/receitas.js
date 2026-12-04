const campoBusca = document.getElementById("busca");
const checkboxes = document.querySelectorAll('aside input[type="checkbox"]');
const receitas = document.querySelectorAll(".receita");
const semResultado = document.getElementById("sem-resultado");

function limpar(texto) {
	return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function filtrar() {
	const busca = limpar(campoBusca.value.trim());
	const marcados = [];
	for (const caixa of checkboxes) {
		if (caixa.checked) {
			marcados.push(caixa.value);
		}
	}

	let encontradas = 0;

	for (const receita of receitas) {
		const ingrediente = receita.querySelector(".texto-card").textContent.trim();
		const texto = limpar(receita.textContent);
		const passouBusca = texto.includes(busca);
		const passouFiltro = marcados.length === 0 || marcados.includes(ingrediente);

		receita.hidden = !(passouBusca && passouFiltro);

		if (!receita.hidden) {
			encontradas++;
		}
	}

	semResultado.hidden = encontradas > 0;
}
campoBusca.addEventListener("input", filtrar);

for (const caixa of checkboxes) {
	caixa.addEventListener("change", filtrar);
}
