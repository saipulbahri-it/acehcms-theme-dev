

jQuery_1_7_2(function () {
    jQuery_1_7_2('#block_front_slider .content').adGallery({
        loader_image: './assets/images/page/preloader.gif',
        width: 680,
        height: 400,
        scroll_jump: 1,
        display_next_and_prev: true,
        display_back_and_forward: false,
        slideshow: { enable: true, autostart: true, speed: 5000}
    });
    // Gallery Page
    jQuery_1_7_2('#content .ad-gallery').adGallery({
        loader_image: './assets/images/page/preloader.gif',
        width: 618,
        height: 468,
        scroll_jump: 1,
        display_next_and_prev: true,
        display_back_and_forward: true
    });

    jQuery_1_7_2('.gallery_4columns .gallery_without_description li:nth-child(4n), .gallery_4columns .gallery_with_description li:nth-child(2n), .gallery_3columns .gallery_without_description li:nth-child(3n)').addClass('last_gallery'); // remove padding in last item
    jQuery_1_7_2('.change_gallery a').click(function() {
        if (!jQuery_1_7_2(this).hasClass('active')) {
            if (jQuery_1_7_2(this).hasClass('with_description')) {
                var remove = 'gallery_without_description', add = 'gallery_with_description';
            } else {
                var remove = 'gallery_with_description', add = 'gallery_without_description';
            }
            jQuery_1_7_2('#gallery_list ul').fadeOut('fast',
                function() {
                    jQuery_1_7_2(this).removeClass(remove).addClass(add);
                    jQuery_1_7_2('#gallery_list li').removeClass('last_gallery');
                    jQuery_1_7_2('.gallery_4columns .gallery_without_description li:nth-child(4n), .gallery_4columns .gallery_with_description li:nth-child(2n), .gallery_3columns .gallery_without_description li:nth-child(3n)').addClass('last_gallery'); // remove padding in last item
                    jQuery_1_7_2(this).fadeIn();
                });
            jQuery_1_7_2(this).addClass('active').siblings().removeClass('active');
        }
        return false;
    });
});