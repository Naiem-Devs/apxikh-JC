(function () {
	document.addEventListener("DOMContentLoaded", function () {
		const header = document.querySelector(".header");
		if (!header) return;

		const orangeSections = [".service", ".craft"];
		const darkSections = [".cta", ".experience", ".enjoy", ".product--two"];

		function updateHeaderModifier() {
			const scrollPosition = window.scrollY + header.offsetHeight / 2;
			let appliedModifier = null;

			function isInSection(selector) {
				const section = document.querySelector(selector);
				if (!section) return false;

				const rect = section.getBoundingClientRect();
				const top = rect.top + window.scrollY;
				const bottom = top + section.offsetHeight;

				return scrollPosition >= top && scrollPosition < bottom;
			}

			for (const selector of orangeSections) {
				if (isInSection(selector)) {
					appliedModifier = "header--orange";
					break;
				}
			}

			if (!appliedModifier) {
				for (const selector of darkSections) {
					if (isInSection(selector)) {
						appliedModifier = "header--black";
						break;
					}
				}
			}

			header.classList.remove("header--orange", "header--black");
			if (appliedModifier) {
				header.classList.add(appliedModifier);
			}
		}

		window.addEventListener("scroll", updateHeaderModifier);
		window.addEventListener("resize", updateHeaderModifier);
		updateHeaderModifier();
	});
})();

// product slider active
var productSlider = new Swiper(".product__slider", {
	slidesPerView: "auto",
	centeredSlides: true,
	spaceBetween: 19,
	speed: 1000,
	loop: true,
	// autoplay: {
	//    delay: 2000
	// },
	scrollbar: {
		el: ".swiper-scrollbar",
		hide: false,
		// draggable: true,
	},
});

// testimonial slider active
var testimonialSlider = new Swiper(".testimonial__slider", {
	slidesPerView: 1,
	spaceBetween: 20,
	speed: 1000,
	loop: true,
	autoplay: {
		delay: 2000,
	},
});

// binding slider active
var bindingSlider = new Swiper(".binding__slider", {
	slidesPerView: 1,
	spaceBetween: 0,
	effect: "fade",
	speed: 1000,
	loop: true,
	autoplay: {
		delay: 2000,
	},
});
