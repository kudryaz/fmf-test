<?php

define('FMF_THEME_URI', get_template_directory_uri());

add_action('after_setup_theme', 'fmf_theme_setup');
function fmf_theme_setup() {
    register_nav_menus([
        'header' => 'Header Navigation',
    ]);

    add_theme_support('custom-logo', [
        'height'      => 40,
        'width'       => 180,
        'flex-height' => true,
        'flex-width'  => true,
    ]);

    add_theme_support('post-thumbnails');
    add_theme_support('html5', ['search-form', 'comment-form', 'comment-list', 'gallery', 'caption']);
}

add_action('wp_enqueue_scripts', 'fmf_enqueue_assets');
function fmf_enqueue_assets() {
    // Google Fonts
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Onest:wght@400;500&display=swap', [], null);

    // Theme styles
    wp_enqueue_style('fmf-style', FMF_THEME_URI . '/css/style.css', [], '1.0');

    // Theme script
    wp_enqueue_script('fmf-main', FMF_THEME_URI . '/js/main.js', [], '1.0', true);
}

add_filter('nav_menu_link_attributes', 'fmf_nav_menu_link_atts', 10, 3);
function fmf_nav_menu_link_atts($atts, $item, $args) {
    if ($args->theme_location === 'header') {
        $atts['class'] = 'nav__link';
    }
    return $atts;
}

function fmf_header_menu_fallback() {
    ?>
    <ul class="nav__list">
      <li><a href="#product">О продукте</a></li>
      <li><a href="#composition">Состав</a></li>
      <li><a href="#audience">Для кого</a></li>
      <li><a href="#price">Цена</a></li>
      <li><a href="#faq">Вопросы</a></li>
    </ul>
    <?php
}

function fmf_mobile_menu_fallback() {
    ?>
    <ul class="mobile-nav__list">
      <li><a href="#product">О продукте</a></li>
      <li><a href="#composition">Состав</a></li>
      <li><a href="#audience">Для кого</a></li>
      <li><a href="#price">Цена</a></li>
      <li><a href="#faq">Вопросы</a></li>
    </ul>
    <?php
}

add_action('init', 'fmf_register_faq_cpt');
function fmf_register_faq_cpt() {
    register_post_type('faq', [
        'labels' => [
            'name'          => 'FAQ',
            'singular_name' => 'Вопрос',
            'add_new'       => 'Добавить вопрос',
            'add_new_item'  => 'Новый вопрос',
            'edit_item'     => 'Редактировать вопрос',
            'view_item'     => 'Просмотр вопроса',
            'search_items'  => 'Поиск FAQ',
            'not_found'     => 'Вопросы не найдены',
        ],
        'public'       => false,
        'show_ui'      => true,
        'menu_icon'    => 'dashicons-editor-help',
        'menu_position' => 20,
        'supports'     => ['title', 'editor'],
        'show_in_menu' => true,
    ]);
}

add_action('phpmailer_init', 'fmf_smtp_config');
function fmf_smtp_config($phpmailer) {
    $phpmailer->isSMTP();
    $phpmailer->Host = 'smtp.gmail.com';
    $phpmailer->Port = 587;
    $phpmailer->SMTPAuth = true;
    $phpmailer->SMTPSecure = 'tls';
    $phpmailer->Username = 'kkudravcev413@gmail.com';
    $phpmailer->Password = 'verktcxlbeuqdhmt';
    $phpmailer->From = 'kkudravcev413@gmail.com';
    $phpmailer->FromName = 'Complex SW СУСТАВЫ';
}

add_action('wp_ajax_fmf_send_form', 'fmf_handle_form');
add_action('wp_ajax_nopriv_fmf_send_form', 'fmf_handle_form');
function fmf_handle_form() {
    check_ajax_referer('fmf_form_nonce', '_wpnonce');

    $name  = sanitize_text_field($_POST['name'] ?? '');
    $phone = sanitize_text_field($_POST['phone'] ?? '');
    $email = sanitize_email($_POST['email'] ?? '');
    $consent = !empty($_POST['consent']);

    if (!$name || !$phone || !$email || !$consent) {
        wp_send_json_error(['message' => 'Заполните все обязательные поля']);
    }

    $to_admin = 'kkudravcev413@gmail.com';
    $subject = 'Новая заявка с лендинга Complex SW СУСТАВЫ';

    $body = "Имя: $name\n";
    $body .= "Телефон: $phone\n";
    $body .= "Email: $email\n";
    $body .= "Согласие на обработку: " . ($consent ? 'Да' : 'Нет') . "\n";

    wp_mail($to_admin, $subject, $body);

    $user_subject = 'Ваша заявка принята — Complex SW СУСТАВЫ';
    $user_body = "Здравствуйте, $name!\n\n";
    $user_body .= "Спасибо за вашу заявку. Мы получили ваши данные и свяжемся с вами в ближайшее время.\n\n";
    $user_body .= "Ваш телефон: $phone\n";
    $user_body .= "Ваш email: $email\n\n";
    $user_body .= "С уважением, команда Complex SW СУСТАВЫ";

    $user_sent = wp_mail($email, $user_subject, $user_body, ['Content-Type: text/plain; charset=UTF-8']);

    if ($user_sent) {
        wp_send_json_success(['message' => 'Спасибо! Заявка отправлена. Проверьте вашу почту.']);
    } else {
        wp_send_json_success(['message' => 'Спасибо! Заявка отправлена.']);
    }
}
