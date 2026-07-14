$(function(){

    $('.submenu-toggle').click(function(e){

        e.preventDefault();

        $(this).next('.submenu').slideToggle(200);

        $(this).find('.submenu-arrow').toggleClass('rotate');

    });

});