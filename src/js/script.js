import Swiper from 'swiper';
import { Navigation, Pagination, Keyboard } from 'swiper/modules';
import JustValidate from 'just-validate';

// const validate = new JustValidate('#form');
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";
import "/src/sass/style.scss";

const burger = document.querySelector('.burger')
const menu = document.querySelector('.header__menu')
const close = document.querySelector('.header__menu-close')

function changeMenuStatus() {
    menu.classList.toggle('header__menu-active')

    document.body.style.overflow =
        menu.classList.contains('header__menu-active') ? 'hidden' : ''
}

burger.addEventListener('click', changeMenuStatus)
close.addEventListener('click', changeMenuStatus)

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

try {
    const tabs = document.querySelectorAll('.catalog__tab')
    const contents = document.querySelectorAll('.catalog__content-item')
    tabs.forEach((tab, index) => {
        tab.addEventListener('click', function () {
            tabs.forEach((t, i) => {
                t.classList.remove('catalog__tab-active')
            })
            contents.forEach((c, i) => {
                c.style.display = 'none'
            })
            tab.classList.add('catalog__tab-active')
            contents[index].style.display = 'flex'
        })

    })
    contents.forEach((c, i) => (c.style.display = i == 0 ? 'flex' : 'none'))
} catch (error) {

}

try {
    const validator = new JustValidate('form', { submitFormAutomatically: true });
    validator
        .addField('#name', [
            {
                rule: 'required',
                errorMessage: 'Поле с именем заполнено не корректно'
            },
            {
                rule: 'minLength',
                value: 2,
            },
            {
                rule: 'maxLength',
                value: 40,
            },

        ])
        .addField('#email', [
            {
                rule: 'required',
            },
            {
                rule: 'email',
            },

        ])
        .addField('#question', [
            {
                rule: 'required',
            },
            {
                rule: 'minLength',
                value: 10,
            },
        ])
        .addField('#checkbox', [
            {
                rule: 'required',
            },
        ])
        

} catch (error) {

}

