const MainScript = function () {


    let ui = {
        htmlTag: document.documentElement
    };
    let handler = {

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
        }
    };
    return {
        init: function () {
            handler.create();
        }
    }
};

new MainScript().init();