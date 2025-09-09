let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function showSlide(slideIndex) {
	const navBtns = document.querySelectorAll(".nav-btn");

	// Hide all slides first
	slides.forEach((slide) => {
		slide.classList.add("hidden");
		slide.style.opacity = "0";
	});

	// Show target slide with animation
	const targetSlide = slides[slideIndex];
	targetSlide.classList.remove("hidden");
	targetSlide.style.opacity = "0";
	targetSlide.style.transform = "translateY(20px)";

	// Animate in
	setTimeout(() => {
		targetSlide.style.opacity = "1";
		targetSlide.style.transform = "translateY(0)";
		targetSlide.style.transition = "all 0.6s ease-out";
	}, 50);

	// Update navigation
	navBtns.forEach((btn) => {
		btn.classList.remove("bg-purple-500", "text-white");
		btn.classList.add("bg-gray-200", "text-gray-700");
	});

	navBtns[slideIndex].classList.remove("bg-gray-200", "text-gray-700");
	navBtns[slideIndex].classList.add("bg-purple-500", "text-white");

	currentSlide = slideIndex;
	updateProgress();
	updateSlideCounter();
}

function updateProgress() {
	const progressBar = document.getElementById("progressBar");
	const progress = ((currentSlide + 1) / totalSlides) * 100;
	progressBar.style.width = `${progress}%`;

	// Add completion celebration
	if (progress === 100) {
		setTimeout(() => {
			progressBar.style.background = "linear-gradient(90deg, #10b981, #059669)";
			progressBar.style.boxShadow = "0 0 20px rgba(16, 185, 129, 0.5)";
		}, 500);
	}
}

function updateSlideCounter() {
	let counter = document.getElementById("slideCounter");
	if (!counter) {
		counter = document.createElement("div");
		counter.id = "slideCounter";
		counter.className =
			"fixed bottom-4 right-4 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg text-sm font-medium text-gray-700 z-40";
		document.body.appendChild(counter);
	}
	counter.textContent = `${currentSlide + 1} / ${totalSlides}`;
}

function _verificarIdade() {
	const idade = parseInt(document.getElementById("idadeInput").value);
	const resultado = document.getElementById("resultadoIdade");

	let mensagem = "";
	let cor = "";

	if (Number.isNaN(idade) || idade < 0) {
		mensagem = "⚠️ Por favor, digite uma idade válida.";
		cor = "bg-yellow-100 border-yellow-400 text-yellow-800";
	} else if (idade >= 18) {
		mensagem =
			"✅ Maior de idade! Pode votar, dirigir e assumir responsabilidades legais.";
		cor = "bg-green-100 border-green-400 text-green-800";
	} else {
		mensagem = "❌ Menor de idade. Ainda não pode votar ou dirigir sozinho.";
		cor = "bg-red-100 border-red-400 text-red-800";
	}

	resultado.innerHTML = mensagem;
	resultado.className = `mt-4 p-4 rounded-lg border-l-4 ${cor}`;
	resultado.classList.remove("hidden");
}

function _testarLogin() {
	const usuario = document.getElementById("loginUser").value;
	const senha = document.getElementById("loginSenha").value;
	const resultado = document.getElementById("resultadoLogin");

	let mensagem = "";
	let cor = "";

	if (usuario === "admin" && senha === "123456") {
		mensagem = `✅ Login realizado com sucesso! Bem-vindo, ${usuario}!`;
		cor = "bg-green-100 border-green-400 text-green-800";
	} else if (usuario === "" || senha === "") {
		mensagem = "⚠️ Por favor, preencha todos os campos.";
		cor = "bg-yellow-100 border-yellow-400 text-yellow-800";
	} else {
		mensagem = "❌ Usuário ou senha incorretos. Tente: admin / 123456";
		cor = "bg-red-100 border-red-400 text-red-800";
	}

	resultado.innerHTML = mensagem;
	resultado.className = `p-4 rounded-lg border-l-4 ${cor}`;
	resultado.classList.remove("hidden");
}

function _mostrarRespostasLogicas() {
	const resultado = document.getElementById("respostasLogicas");
	resultado.innerHTML = `
                <h5 class="font-semibold mb-2">💡 Dicas para discussão:</h5>
                <p class="text-sm text-blue-700 mb-2">
                    Lembre-se das tabelas verdade! Discuta com seus colegas:
                </p>
                <ul class="text-sm space-y-1">
                    <li>• Como o operador && funciona?</li>
                    <li>• Quando || retorna verdadeiro?</li>
                    <li>• O que acontece com parênteses?</li>
                    <li>• Como avaliar expressões complexas?</li>
                </ul>
            `;
	resultado.classList.remove("hidden");
}

function _mostrarAnalise() {
	const resultado = document.getElementById("analiseResultado");
	resultado.innerHTML = `
                <h5 class="font-semibold mb-2">🤔 Pontos para reflexão:</h5>
                <p class="text-sm text-orange-700 mb-2">
                    Analise a ordem das condições! Perguntas para discussão:
                </p>
                <ul class="text-sm space-y-1">
                    <li>• Qual condição é testada primeiro?</li>
                    <li>• Por que a idade 65 não chega ao "Idoso"?</li>
                    <li>• Como corrigir a ordem das condições?</li>
                    <li>• Qual é a importância da sequência no if-else if?</li>
                </ul>
            `;
	resultado.classList.remove("hidden");
}

// Keyboard navigation
document.addEventListener("keydown", (event) => {
	if (event.key === "ArrowRight" && currentSlide < totalSlides - 1) {
		showSlide(currentSlide + 1);
	} else if (event.key === "ArrowLeft" && currentSlide > 0) {
		showSlide(currentSlide - 1);
	} else if (event.key === "Home") {
		showSlide(0);
	} else if (event.key === "End") {
		showSlide(totalSlides - 1);
	}
});

// Initialize presentation
document.addEventListener("DOMContentLoaded", () => {
	showSlide(0);

	// Add smooth transitions to all slides
	const slides = document.querySelectorAll(".slide");
	slides.forEach((slide) => {
		slide.style.transition = "all 0.6s ease-out";
	});

	// Add hover effects to navigation buttons
	const navBtns = document.querySelectorAll(".nav-btn");
	navBtns.forEach((btn) => {
		btn.addEventListener("mouseenter", function () {
			if (!this.classList.contains("bg-purple-500")) {
				this.style.transform = "scale(1.05)";
			}
		});

		btn.addEventListener("mouseleave", function () {
			this.style.transform = "scale(1)";
		});
	});
});
