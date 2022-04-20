(function ($) {
  //colorbox
  $(".colorbox").colorbox({rel:'colorbox',  width:"50%"});

  enableTabs();
  
  function enableTabs() {
    jQuery('.tabs').each(function() {
      jQuery(this).find('.tab').hide();
      jQuery(this).find('.tab:first-child').show();
      jQuery(this).find('.tab-header ul li:first-child').addClass('active-tab');
      jQuery(this).find('.tab-header li a').click(function(e) {
        e.preventDefault();
      });
      jQuery(this).find('.tab-header li').click(function() {
        var target = jQuery(this).find('a').attr('href');
        jQuery(this).parent().parent().parent().find('.tab').fadeOut(200);
        jQuery(this).parent().parent().parent().find(target).delay(200).fadeIn(200);
        jQuery(this).parent().find('.active-tab').removeClass('active-tab');
        jQuery(this).addClass('active-tab');
      });
    });
  }
 
})(jQuery);
