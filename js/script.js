$(function() {
    // ハンバーガーボタンがクリックされたときの処理
    $('#js-btnHamburger').on('click', function() {
        // ハンバーガーボタンとナビゲーションメニューに'is-open'クラスを付け外しする
        $(this).toggleClass('is-open');
        $('.gnav').toggleClass('is-open');
    });
});