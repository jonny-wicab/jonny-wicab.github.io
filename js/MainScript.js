const MainScript = function () {

    const LIGHT = true;
    const DARK = false;

    let ui = {
        labelTheme: document.getElementById('labelTheme'),
        radio: document.getElementById('switchCheckTheme'),
        htmlTag: document.documentElement
    };
    let handler = {
        onClickRadio: function (event) {
            let value = "", labelText = "";
            switch (event.target.checked) {
                case LIGHT:
                    value = "light";
                    labelText = "Dark";
                    break;
                case DARK:
                    value = "dark";
                    labelText = "Light";
                    break;
            }
            ui.htmlTag.setAttribute("data-bs-theme", value);
            ui.labelTheme.innerHTML = labelText;
        },
        setConfigVideo: function () {
            
            document.addEventListener('DOMContentLoaded', () => {
                const modals = document.querySelectorAll('.modal');

                modals.forEach(modal => {
                    modal.addEventListener('hidden.bs.modal', () => {
                        const videos = modal.querySelectorAll('video');
                        videos.forEach(video => {
                            video.pause();
                            video.currentTime = 0;
                        });
                    });

                    
                    modal.addEventListener('shown.bs.modal', () => {
                        const videos = modal.querySelectorAll('video');
                        videos.forEach(video => {
                            video.play(); 
                        });
                    });
                });
            });
        },
        create: function () {
            handler.setConfigVideo();
            ui.radio.onclick = handler.onClickRadio;
            ui.radio.click();
        }
    };
    return {
        init: function () {
            handler.create();
        }
    }
};

new MainScript().init();