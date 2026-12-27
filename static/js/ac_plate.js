const autoCompletePLT = new autoComplete({
	name: 'acPlate',
	selector: '#acPlate',
	data: {
		src: async () => {
			try {
				document.getElementById("acPlate").setAttribute("placeholder", "Завантаження номерів...");
				//const source = await fetch("/data/plates.json?v=" + Math.floor(Date.now() / 36000));
				const source = await fetch("/data/plates.json");
				if (!source.ok) throw new Error(`HTTP ${source.status}`);
				const data = await source.json();
				document.getElementById("acPlate").setAttribute("placeholder", autoCompletePLT.placeHolder);
				return data;
			} catch (error) {
				console.error(error);
				document.getElementById("acPlate").setAttribute("placeholder", "Помилка завантаження");
				document.getElementById("alertPlace").innerHTML =
					'<div class="alert alert-danger">Не вдалося завантажити дані. Оновіть сторінку пізніше.</div>';
				return [];
			}
		},
		keys: ['lb'],
		cache: true,
		filter: (list) => {
			const filteredResults = Array.from(new Set(list.map((value) => value.match))).map((id) => {
				return list.find((value) => value.match === id);
			});
			return filteredResults;
		},
	},
	placeHolder: "цифри і латинські літери...",
	threshold: 2,
	diacritics: false,
	resultsList: {
		element: (list, data) => {
			const info = document.createElement('p');
			if (data.results.length) {
				info.innerHTML = `Показано <b>${data.results.length}</b> з <b>${data.matches.length}</b> знайдених`;
			} else {
				info.innerHTML = `Нічого не знайдено за шаблоном <b>"${data.query}"</b>`;
			}
			list.prepend(info);
		},
		noResults: true,
		maxResults: 12,
		tabSelect: true,
	},
	resultItem: {
		element: (item, data) => {
			item.style = "display: flex; justify-content: space-between;";
			let additional = data.value.ad === undefined ? '' : data.value.ad;
			item.innerHTML = `
			<span style="text-overflow: ellipsis; white-space: nowrap; overflow: hidden;">
				${data.match}
			</span>
			<span class="text-muted" style="display: flex; align-items: center; font-size: 14px; text-transform: uppercase;">
				${additional}
			</span>`;
		},
		highlight: true,
	},
	events: {
		input: {
			focus() {
				if (autoCompletePLT.input.value.length) autoCompletePLT.start();
			},
			selection(event) {
				const feedback = event.detail;
				autoCompletePLT.input.blur();
				const selection = feedback.selection.value.lb;
				autoCompletePLT.input.value = selection;
				let color = feedback.selection.value.co;
				if      (color == 'WHT') color = 'білого'
				else if (color == 'BLK') color = 'чорного'
				else if (color == 'GRA') color = 'сірого'
				else if (color == 'BLU') color = 'синього'
				else if (color == 'YEL') color = 'жовтого'
				else if (color == 'GRN') color = 'зеленого'
				else if (color == 'RED') color = 'червоного'
				else if (color == 'ORN') color = 'оранжевого'
				else if (color == 'VIO') color = 'фіолетового'
				else if (color == 'BEI') color = 'бежевого'
				else if (color == 'BRN') color = 'коричневого'
				else                     color = 'не вказаного'
				let acc = 'Так'
				if (feedback.selection.value.ac == '0')
					acc = 'Ні'
				document.getElementById("resPlate").innerHTML =
					`<p class="lead"><b>${feedback.selection.value.ad}</b> ${feedback.selection.value.mo}, ${color} кольору</p><p>Корпус: ${feedback.selection.value.ho}</p><p>В базі шлагбауму: ${acc} </p>`;
			},
		},
	},
});
