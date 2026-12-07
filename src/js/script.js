import Swiper from 'swiper';
import { Navigation, Pagination, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";
import "/src/sass/style.scss";

try {
    new Swiper('.works__slider', {
        modules: [Navigation, Pagination, Keyboard],
        slidesPerView: 1,
        navigation: {
            nextEl: '.icon-right-open',
            prevEl: '.icon-left-open',
            enabled: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            enabled: false,
        },
        keyboard: {
            enabled: true,
        },

        loop: true,
        breakpoints: {
            1200: {
                slidesPerView: 3,
                spaceBetween: 10,
                pagination: {
                    enabled: true,
                },
                navigation: {
                    enabled: true,
                }
            }
        },
    });
} catch (e) {
    console.log(e)
}


















