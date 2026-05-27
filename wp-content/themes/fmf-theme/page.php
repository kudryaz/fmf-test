<?php get_header(); ?>

<div class="container" style="padding-top: 160px; padding-bottom: 80px; min-height: 60vh;">
  <?php
  while (have_posts()) :
      the_post();
      the_content();
  endwhile;
  ?>
</div>

<?php get_footer(); ?>
