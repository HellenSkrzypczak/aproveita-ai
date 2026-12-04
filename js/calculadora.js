const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (evento) {
	evento.preventDefault();

	const pessoas = Number(document.getElementById("pessoas").value);
	const kgPorSemana = Number(document.getElementById("kg").value);
	const precoPorKg = Number(document.getElementById("preco").value);

	if (pessoas < 1) {
		return;
	}

	const kgPorAno = kgPorSemana * 52;
	const kgPorPessoa = kgPorAno / pessoas;
	const custoPorAno = kgPorAno * precoPorKg;

	document.getElementById("resultado-ano").textContent = formatarKg(kgPorAno);
	document.getElementById("resultado-pessoa").textContent = formatarKg(kgPorPessoa);
	document.getElementById("resultado-custo").textContent = custoPorAno.toLocaleString("pt-BR", {
		style: "currency",
		currency: "BRL",
	});
});

function formatarKg(valor) {
	return valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " kg";
}
