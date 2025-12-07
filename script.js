// Smooth scroll to Professional Summary
$('#view-resume').on('click', function(e){
  e.preventDefault();
  $('html, body').animate({
    scrollTop: $('#professional-summary').offset().top - 20
  }, 600);
});

// Contact form message (fake)
$('#contact-form').on('submit', function(e){
  e.preventDefault();
  $('#form-result').html("<p style='color:green; font-weight:700;'>Message sent successfully!</p>");
});
