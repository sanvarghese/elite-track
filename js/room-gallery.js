/* =========================================================
   ROOM GALLERY — Natural image size
   ========================================================= */
(function ($) {
    "use strict";

    $(document).on('click', '.room-gallery-trigger', function (e) {
        e.preventDefault();

        var $trigger = $(this);
        var roomName = $trigger.data('room') || 'Room Gallery';
        var images   = $trigger.data('images') || [];

        if (!images.length) return;

        $('#roomGalleryModalLabel').text(roomName);

        var $slider = $('#roomSlider');
        $slider.empty();

        $.each(images, function (i, src) {
            $slider.append(
                '<div class="slide-item">' +
                    '<a href="' + src + '" class="room-lightbox">' +
                        '<img src="' + src + '" alt="' + roomName + ' - ' + (i + 1) + '">' +
                    '</a>' +
                '</div>'
            );
        });

        // Destroy previous instance
        if ($slider.hasClass('slick-initialized')) {
            $slider.slick('unslick');
        }

        var modalEl = document.getElementById('roomGalleryModal');
        var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.show();

        $(modalEl).one('shown.bs.modal', function () {
            $slider.slick({
                dots: true,
                infinite: true,
                arrows: true,
                speed: 450,
                slidesToShow: 1,
                slidesToScroll: 1,
                adaptiveHeight: true,          // ← this is the key
                prevArrow: '<button type="button" class="slick-prev"><i class="fas fa-chevron-left"></i></button>',
                nextArrow: '<button type="button" class="slick-next"><i class="fas fa-chevron-right"></i></button>'
            });

            // Magnific lightbox
            $slider.find('.room-lightbox').magnificPopup({
                type: 'image',
                gallery: {
                    enabled: true,
                    navigateByImgClick: true,
                    preload: [0, 1]
                },
                mainClass: 'mfp-fade place-lightbox',
                removalDelay: 300,
                closeOnContentClick: true
            });
        });
    });

    // Cleanup
    $('#roomGalleryModal').on('hidden.bs.modal', function () {
        var $slider = $('#roomSlider');
        if ($slider.hasClass('slick-initialized')) {
            $slider.slick('unslick');
        }
        $slider.empty();
    });

})(jQuery);