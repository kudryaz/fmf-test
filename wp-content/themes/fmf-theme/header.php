<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?php wp_title('|', true, 'right'); bloginfo('name'); ?></title>
  <link rel="icon" type="image/svg+xml" href="<?php echo FMF_THEME_URI; ?>/favicon.svg">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="header">
  <div class="container">
    <div class="header__inner">
      <div class="header__left">
        <a href="<?php echo home_url('/'); ?>" class="logo">
          <?php
          if (has_custom_logo()) {
              the_custom_logo();
          } else {
              echo '<img src="' . FMF_THEME_URI . '/assets/images/header/logo_fmf.svg" alt="' . get_bloginfo('name') . '" class="logo__img">';
          }
          ?>
        </a>
      </div>
      <div class="header__center">
        <nav class="nav">
          <?php
          wp_nav_menu([
              'theme_location' => 'header',
              'container'      => false,
              'menu_class'     => 'nav__list',
              'depth'          => 1,
              'fallback_cb'    => 'fmf_header_menu_fallback',
          ]);
          ?>
        </nav>
      </div>
      <div class="header__right">
        <a href="#footer" class="btn btn--outline header__desktop-only">Оставить заявку</a>
        <a href="#" class="header__desktop-only header__arrow-link">
          <img src="<?php echo FMF_THEME_URI; ?>/assets/images/header/link_arrow.svg" alt="" class="header__arrow">
        </a>
        <a href="#" class="header__icon-btn header__mobile-only">
          <img src="<?php echo FMF_THEME_URI; ?>/assets/images/header/basket.svg" alt="Корзина" class="header__icon">
        </a>
      </div>
      <button class="header__menu-btn header__mobile-only" aria-label="Меню">
        <span class="hamburger">
          <span class="hamburger__line"></span>
          <span class="hamburger__line"></span>
          <span class="hamburger__line"></span>
        </span>
      </button>
    </div>
  </div>
  <nav class="mobile-nav">
    <?php
    wp_nav_menu([
        'theme_location' => 'header',
        'container'      => false,
        'menu_class'     => 'mobile-nav__list',
        'depth'          => 1,
        'fallback_cb'    => 'fmf_mobile_menu_fallback',
    ]);
    ?>
  </nav>
</header>

<main>
