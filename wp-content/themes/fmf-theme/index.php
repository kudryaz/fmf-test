<?php
// Fallback template
get_header();
?>

<div class="container" style="padding-top: 160px; padding-bottom: 80px; min-height: 60vh;">
  <?php
  if (have_posts()) :
      while (have_posts()) : the_post();
          the_title('<h2>', '</h2>');
          the_content();
      endwhile;
  endif;
  ?>
</div>

<?php get_footer(); ?>
