// Script mínimo para cargar y previsualizar el video de campaña
document.addEventListener('DOMContentLoaded', function(){
	const fileInput = document.getElementById('video-file');
	const urlInput = document.getElementById('video-url');
	const loadUrlBtn = document.getElementById('load-url');
	const campaignVideo = document.getElementById('campaign-video');

	if(fileInput){
		fileInput.addEventListener('change', function(e){
			const file = e.target.files[0];
			if(!file) return;
			const url = URL.createObjectURL(file);
			// reemplaza el contenido del video con la fuente seleccionada
			campaignVideo.innerHTML = '';
			const src = document.createElement('source');
			src.src = url;
			src.type = file.type || 'video/mp4';
			campaignVideo.appendChild(src);
			campaignVideo.load();
			campaignVideo.play().catch(()=>{});
		});
	}

	if(loadUrlBtn){
		loadUrlBtn.addEventListener('click', function(){
			const url = urlInput.value.trim();
			if(!url) return alert('Pega una URL válida.');
			// Si es YouTube o Vimeo, insertamos iframe; si es directo a mp4, lo cargamos en <video>
			if(url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com')){
				const iframe = document.createElement('iframe');
				iframe.width = '560'; iframe.height = '315'; iframe.frameBorder = '0'; iframe.allowFullscreen = true;
				// convertir URL de YouTube a embed cuando sea posible
				let embed = url;
				if(url.includes('youtube.com/watch')){
					const id = new URL(url).searchParams.get('v');
					embed = 'https://www.youtube.com/embed/' + id;
				}
				if(url.includes('youtu.be')){
					const id = url.split('/').pop();
					embed = 'https://www.youtube.com/embed/' + id;
				}
				iframe.src = embed;
				campaignVideo.style.display = 'none';
				// insertar después del contenedor de video
				const parent = campaignVideo.parentElement;
				// eliminar iframe anterior si existe
				const old = parent.querySelector('iframe.user-embed'); if(old) old.remove();
				iframe.classList.add('user-embed');
				parent.appendChild(iframe);
			} else if(url.endsWith('.mp4')){
				campaignVideo.style.display = '';
				campaignVideo.innerHTML = '';
				const src = document.createElement('source');
				src.src = url; src.type = 'video/mp4';
				campaignVideo.appendChild(src);
				campaignVideo.load();
				campaignVideo.play().catch(()=>{});
			} else {
				alert('URL no reconocida. Usa YouTube/Vimeo o un enlace directo a .mp4');
			}
		});
	}
});

