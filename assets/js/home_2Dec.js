$(document).ready(function(){
  //customer review section on every pag
  if ($(window).width() > 1349){
    $('.solution-image-height').css('height', '375px')
  }
  if($(window).width() >= 1400){
    $('.customer-review-btn').css('margin-top', '20px');
  }else{
    $('.customer-review-btn').css('margin-top', '0px');
  }
  //career form 
  $('#cSubmit').click(function(e){
    e.preventDefault();
    $('#success_message_1').addClass('d-none'); // Hide success message on new submission
    var cName = $('#cName').val();
    var cEmail = $('#cEmail').val();
    var cMobile = $('#cMobile').val();
    var cPosition = $('#cPosition :selected').val();
    var cFile = $('#cFile')[0].files;
    var is_valid = true;
    if($('#cFile').val() != '')
    {
      var ext = (cFile[0].name).split('.').pop();
      if(ext=="pdf" || ext=="docx" || ext=="doc"){
        is_valid = true;
      } else{
          alert('Please browse valid file only');
          is_valid = false;
      }
    }
    $('#cName_error').html('');
    $('#cEmail_error').html('');
    $('#cMobile_error').html('');
    $('#cPosition_error').html('');
    $('#cFile_error').html('');
    if (cFile.length === 0 || cFile[0] === undefined)
    {
      $('#cFile_error').html('Please browse file');
      is_valid = false;
    }
    if(cName == '')
    {
      $('#cName_error').html('Enter full name');
      is_valid = false;
    }
    if(cEmail == '')
    {
      $('#cEmail_error').html('Enter email');
      is_valid = false;
    }else if(!isValidEmail(cEmail)){
      $('#cEmail_error').html('Enter valid email');
      is_valid = false;
    }
    if(cMobile == '')
    {
      $('#cMobile_error').html('Enter mobile number');
      is_valid = false;
    }
    if(cPosition == '')
    {
      $('#cPosition_error').html('Select Position');
      is_valid = false;
    }
    if (is_valid) {
      $('.loader').show();
      var csrfToken = $('meta[name="csrf-token"]').attr('content');
      var formData = new FormData();
      formData.append('_token', csrfToken);
      formData.append('cName', cName);
      formData.append('cEmail', cEmail);
      formData.append('cMobile', cMobile);
      formData.append('cPosition', cPosition);
      if($('#cFile').val() != ''){
        formData.append('cFile', document.getElementById("cFile").files[0]);
      }
      $.ajax({
          url: '/career-form/',
          type: 'POST',
          data: formData,
          cache: false,
          contentType: false,
          processData: false,
          dataType: 'json', // Explicitly tell jQuery to parse JSON
          success: function(response) {
            $('.loader').hide();
              console.log('Response:', response);
              // Response is already parsed as JSON object by jQuery
              if (response && response.data === 'success') {
                console.log('Form submitted successfully, resetting form...');
                $('#success_message_1').removeClass('d-none');
                // Clear all input fields individually
                $('#cName').val('').trigger('change');
                $('#cEmail').val('').trigger('change');
                $('#cMobile').val('').trigger('change');
                $('#cFile').val('');
                // Reset select dropdown to selected option (Senior Business Analyst)
                $('#cPosition').val('Senior Business Analyst').trigger('change');
                // Clear all error messages
                $('#cName_error').html('');
                $('#cEmail_error').html('');
                $('#cMobile_error').html('');
                $('#cPosition_error').html('');
                $('#cFile_error').html('');
                // Reset form (for any other fields)
                try {
                  $('#firstForm')[0].reset();
                  console.log('Form reset completed');
                } catch(e) {
                  console.log('Form reset error:', e);
                }
                // Scroll to success message
                $('html, body').animate({
                  scrollTop: $('#success_message_1').offset().top - 100
                }, 500);
                // Hide success message after 5 seconds
                setTimeout(function() {
                  $('#success_message_1').addClass('d-none');
                }, 5000);
              } else {
                  alert('Form not submitted, please try again!');
              }
          },
          error: function(error) {
            $('.loader').hide();
              console.log(error);
              alert('An error occurred while submitting the form. Please try again.');
          }
      });
    }
  });
  $('#cSubmit1').click(function(e){
    e.preventDefault();
    $('#success_message_2').addClass('d-none'); // Hide success message on new submission
    var cName1 = $('#cName1').val();
    var cEmail1 = $('#cEmail1').val();
    var cMobile1 = $('#cMobile1').val();
    var cPosition1 = $('#cPosition1 :selected').val();
    var cFile1 = $('#cFile1')[0].files;
    var is_valid = true;
    if($('#cFile1').val() != '')
    {
      var ext = (cFile1[0].name).split('.').pop();
      if(ext=="pdf" || ext=="docx" || ext=="doc"){
        is_valid = true;
      } else{
          alert('Please browse valid file only');
          is_valid = false;
      }
    }
    $('#cName1_error').html('');
    $('#cEmail1_error').html('');
    $('#cMobile1_error').html('');
    $('#cPosition1_error').html('');
    $('#cFile1_error').html('');
    if (cFile1.length === 0 || cFile1[0] === undefined)
    {
      $('#cFile1_error').html('Please browse file');
      is_valid = false;
    }
    if(cName1 == '')
    {
      $('#cName1_error').html('Enter full name');
      is_valid = false;
    }
    if(cEmail1 == '')
    {
      $('#cEmail1_error').html('Enter email');
      is_valid = false;
    }else if(!isValidEmail(cEmail1)){
      $('#cEmail1_error').html('Enter valid email');
      is_valid = false;
    }
    if(cMobile1 == '')
    {
      $('#cMobile1_error').html('Enter mobile number');
      is_valid = false;
    }
    if(cPosition1 == '')
    {
      $('#cPosition1_error').html('Select Position');
      is_valid = false;
    }
    if (is_valid) {
      $('.loader').show();
      var csrfToken = $('meta[name="csrf-token"]').attr('content');
      var formData = new FormData();
      formData.append('_token', csrfToken);
      formData.append('cName', cName1);
      formData.append('cEmail', cEmail1);
      formData.append('cMobile', cMobile1);
      formData.append('cPosition', cPosition1);
      if($('#cFile').val() != ''){
        formData.append('cFile', document.getElementById("cFile1").files[0]);
      }
      $.ajax({
          url: '/career-form/',
          type: 'POST',
          data: formData,
          cache: false,
          contentType: false,
          processData: false,
          dataType: 'json', // Explicitly tell jQuery to parse JSON
          success: function(response) {
            $('.loader').hide();
              console.log('Response:', response);
              // Response is already parsed as JSON object by jQuery
              if (response && response.data === 'success') {
                console.log('Form submitted successfully, resetting form...');
                $('#success_message_2').removeClass('d-none');
                // Clear all input fields individually
                $('#cName1').val('').trigger('change');
                $('#cEmail1').val('').trigger('change');
                $('#cMobile1').val('').trigger('change');
                $('#cFile1').val('');
                // Reset select dropdown to selected option (Pre-Sales Consultant)
                $('#cPosition1').val('Pre-Sales Consultant').trigger('change');
                // Clear all error messages
                $('#cName1_error').html('');
                $('#cEmail1_error').html('');
                $('#cMobile1_error').html('');
                $('#cPosition1_error').html('');
                $('#cFile1_error').html('');
                // Reset form (for any other fields)
                try {
                  $('#secondForm')[0].reset();
                  console.log('Form reset completed');
                } catch(e) {
                  console.log('Form reset error:', e);
                }
                // Scroll to success message
                $('html, body').animate({
                  scrollTop: $('#success_message_2').offset().top - 100
                }, 500);
                // Hide success message after 5 seconds
                setTimeout(function() {
                  $('#success_message_2').addClass('d-none');
                }, 5000);
              } else {
                  alert('Form not submitted, please try again!');
              }
          },
          error: function(error) {
            $('.loader').hide();
              console.log(error);
              alert('An error occurred while submitting the form. Please try again.');
          }
      });
    }
  });
  //second career form
  $('#cSubmit2').click(function(e){
    e.preventDefault();
    $('#success_message_5').addClass('d-none'); // Hide success message on new submission
    var cName2 = $('#cName2').val();
    var cEmail2 = $('#cEmail2').val();
    var cMobile2 = $('#cMobile2').val();
    var cPosition2 = $('#cPosition2 :selected').val();
    var cFile2 = $('#cFile2')[0].files;
    var is_valid2 = true;
    if($('#cFile2').val() != '')
    {
      var ext = (cFile2[0].name).split('.').pop();
      if(ext=="pdf" || ext=="docx" || ext=="doc"){
        is_valid2 = true;
      } else{
          alert('Please browse valid file only');
          is_valid2 = false;
      }
    }
    $('#cName2_error').html('');
    $('#cEmail2_error').html('');
    $('#cMobile2_error').html('');
    $('#cPosition2_error').html('');
    $('#cFile2_error').html('');
    if (cFile2.length === 0 || cFile2[0] === undefined)
    {
      $('#cFile2_error').html('Please browse file');
      is_valid2 = false;
    }
    if(cName2 == '')
    {
      $('#cName2_error').html('Enter full name');
      is_valid2 = false;
    }
    if(cEmail2 == '')
    {
      $('#cEmail2_error').html('Enter email');
      is_valid2 = false;
    }else if(!isValidEmail(cEmail2)){
      $('#cEmail2_error').html('Enter valid email');
      is_valid2 = false;
    }
    if(cMobile2 == '')
    {
      $('#cMobile2_error').html('Enter mobile number');
      is_valid2 = false;
    }
    if(cPosition2 == '')
    {
      $('#cPosition2_error').html('Select Position');
      is_valid2 = false;
    }
    if (is_valid2) {
      $('.loader').show();
      var csrfToken = $('meta[name="csrf-token"]').attr('content');
      var formData = new FormData();
      formData.append('_token', csrfToken);
      formData.append('cName', cName2);
      formData.append('cEmail', cEmail2);
      formData.append('cMobile', cMobile2);
      formData.append('cPosition', cPosition2);
      if($('#cFile2').val() != ''){
        formData.append('cFile', document.getElementById("cFile2").files[0]);
      }
      $.ajax({
          url: '/career-form/',
          type: 'POST',
          data: formData,
          cache: false,
          contentType: false,
          processData: false,
          dataType: 'json', // Explicitly tell jQuery to parse JSON
          success: function(response) {
            $('.loader').hide();
              console.log('Response:', response);
              // Response is already parsed as JSON object by jQuery
              if (response && response.data === 'success') {
                console.log('Form submitted successfully, resetting form...');
                $('#success_message_5').removeClass('d-none');
                // Clear all input fields individually
                $('#cName2').val('').trigger('change');
                $('#cEmail2').val('').trigger('change');
                $('#cMobile2').val('').trigger('change');
                $('#cFile2').val('');
                // Reset select dropdown to selected option (Full Stack Developer)
                $('#cPosition2').val('Full Stack Developer').trigger('change');
                // Clear all error messages
                $('#cName2_error').html('');
                $('#cEmail2_error').html('');
                $('#cMobile2_error').html('');
                $('#cPosition2_error').html('');
                $('#cFile2_error').html('');
                // Reset form (for any other fields)
                try {
                  $('#javaForm')[0].reset();
                  console.log('Form reset completed');
                } catch(e) {
                  console.log('Form reset error:', e);
                }
                // Scroll to success message
                $('html, body').animate({
                  scrollTop: $('#success_message_5').offset().top - 100
                }, 500);
                // Hide success message after 5 seconds
                setTimeout(function() {
                  $('#success_message_5').addClass('d-none');
                }, 5000);
              } else {
                  alert('Form not submitted, please try again!');
              }
          },
          error: function(error) {
            $('.loader').hide();
              console.log(error);
              alert('An error occurred while submitting the form. Please try again.');
          }
      });
    }
  });
  //career third form
  $('#cSubmit3').click(function(e){
    e.preventDefault();
    $('#success_message_3').addClass('d-none'); // Hide success message on new submission
    var cName3 = $('#cName3').val();
    var cEmail3 = $('#cEmail3').val();
    var cMobile3 = $('#cMobile3').val();
    var cPosition3 = $('#cPosition3 :selected').val();
    var cFile3 = $('#cFile3')[0].files;
    var is_valid3 = true;
    if($('#cFile3').val() != '')
    {
      var ext = (cFile3[0].name).split('.').pop();
      if(ext=="pdf" || ext=="docx" || ext=="doc"){
        is_valid3 = true;
      } else{
          alert('Please browse valid file only');
          is_valid3 = false;
      }
    }
    $('#cName3_error').html('');
    $('#cEmail3_error').html('');
    $('#cMobile3_error').html('');
    $('#cPosition3_error').html('');
    $('#cFile3_error').html('');
    if (cFile3.length === 0 || cFile3[0] === undefined)
    {
      $('#cFile3_error').html('Please browse file');
      is_valid3 = false;
    }
    if(cName3 == '')
    {
      $('#cName3_error').html('Enter full name');
      is_valid3 = false;
    }
    if(cEmail3 == '')
    {
      $('#cEmail3_error').html('Enter email');
      is_valid3 = false;
    }else if(!isValidEmail(cEmail3)){
      $('#cEmail3_error').html('Enter valid email');
      is_valid3 = false;
    }
    if(cMobile3 == '')
    {
      $('#cMobile3_error').html('Enter mobile number');
      is_valid3 = false;
    }
    if(cPosition3 == '')
    {
      $('#cPosition3_error').html('Select Position');
      is_valid3 = false;
    }
    if (is_valid3) {
      $('.loader').show();
      var csrfToken = $('meta[name="csrf-token"]').attr('content');
      var formData = new FormData();
      formData.append('_token', csrfToken);
      formData.append('cName', cName3);
      formData.append('cEmail', cEmail3);
      formData.append('cMobile', cMobile3);
      formData.append('cPosition', cPosition3);
      if($('#cFile3').val() != ''){
        formData.append('cFile', document.getElementById("cFile3").files[0]);
      }
      $.ajax({
          url: '/career-form/',
          type: 'POST',
          data: formData,
          cache: false,
          contentType: false,
          processData: false,
          dataType: 'json', // Explicitly tell jQuery to parse JSON
          success: function(response) {
            $('.loader').hide();
              console.log('Response:', response);
              // Response is already parsed as JSON object by jQuery
              if (response && response.data === 'success') {
                console.log('Form submitted successfully, resetting form...');
                $('#success_message_3').removeClass('d-none');
                // Clear all input fields individually
                $('#cName3').val('').trigger('change');
                $('#cEmail3').val('').trigger('change');
                $('#cMobile3').val('').trigger('change');
                $('#cFile3').val('');
                // Reset select dropdown to selected option (Manager Quality Analyst)
                $('#cPosition3').val('Manager Quality Analyst').trigger('change');
                // Clear all error messages
                $('#cName3_error').html('');
                $('#cEmail3_error').html('');
                $('#cMobile3_error').html('');
                $('#cPosition3_error').html('');
                $('#cFile3_error').html('');
                // Reset form (for any other fields)
                try {
                  $('#thirdForm')[0].reset();
                  console.log('Form reset completed');
                } catch(e) {
                  console.log('Form reset error:', e);
                }
                // Scroll to success message
                $('html, body').animate({
                  scrollTop: $('#success_message_3').offset().top - 100
                }, 500);
                // Hide success message after 5 seconds
                setTimeout(function() {
                  $('#success_message_3').addClass('d-none');
                }, 5000);
              } else {
                  alert('Form not submitted, please try again!');
              }
          },
          error: function(error) {
            $('.loader').hide();
              console.log(error);
              alert('An error occurred while submitting the form. Please try again.');
          }
      });
    }
  });
  //Career fourth form
  $('#cSubmit4').click(function(e){
    e.preventDefault();
    $('#success_message_4').addClass('d-none'); // Hide success message on new submission
    var cName4 = $('#cName4').val();
    var cEmail4 = $('#cEmail4').val();
    var cMobile4 = $('#cMobile4').val();
    var cPosition4 = $('#cPosition4 :selected').val();
    var cFile4 = $('#cFile4')[0].files;
    var is_valid4 = true;
    if($('#cFile4').val() != '')
    {
      var ext = (cFile4[0].name).split('.').pop();
      if(ext=="pdf" || ext=="docx" || ext=="doc"){
        is_valid4 = true;
      } else{
          alert('Please browse valid file only');
          is_valid4 = false;
      }
    }
    $('#cName4_error').html('');
    $('#cEmail4_error').html('');
    $('#cMobile4_error').html('');
    $('#cPosition4_error').html('');
    $('#cFile4_error').html('');
    if (cFile4.length === 0 || cFile4[0] === undefined)
    {
      $('#cFile4_error').html('Please browse file');
      is_valid4 = false;
    }
    if(cName4 == '')
    {
      $('#cName4_error').html('Enter full name');
      is_valid4 = false;
    }
    if(cEmail4 == '')
    {
      $('#cEmail4_error').html('Enter email');
      is_valid4 = false;
    }else if(!isValidEmail(cEmail4)){
      $('#cEmail4_error').html('Enter valid email');
      is_valid4 = false;
    }
    if(cMobile4 == '')
    {
      $('#cMobile4_error').html('Enter mobile number');
      is_valid4 = false;
    }
    if(cPosition4 == '')
    {
      $('#cPosition4_error').html('Select Position');
      is_valid4 = false;
    }
    if (is_valid4) {
      $('.loader').show();
      var csrfToken = $('meta[name="csrf-token"]').attr('content');
      var formData = new FormData();
      formData.append('_token', csrfToken);
      formData.append('cName', cName4);
      formData.append('cEmail', cEmail4);
      formData.append('cMobile', cMobile4);
      formData.append('cPosition', cPosition4);
      if($('#cFile4').val() != ''){
        formData.append('cFile', document.getElementById("cFile4").files[0]);
      }
      $.ajax({
          url: '/career-form/',
          type: 'POST',
          data: formData,
          cache: false,
          contentType: false,
          processData: false,
          dataType: 'json', // Explicitly tell jQuery to parse JSON
          success: function(response) {
            $('.loader').hide();
              console.log('Response:', response);
              // Response is already parsed as JSON object by jQuery
              if (response && response.data === 'success') {
                console.log('Form submitted successfully, resetting form...');
                $('#success_message_4').removeClass('d-none');
                // Clear all input fields individually
                $('#cName4').val('').trigger('change');
                $('#cEmail4').val('').trigger('change');
                $('#cMobile4').val('').trigger('change');
                $('#cFile4').val('');
                // Reset select dropdown to selected option (Enterprise Account Manager)
                $('#cPosition4').val('Enterprise Account Manager').trigger('change');
                // Clear all error messages
                $('#cName4_error').html('');
                $('#cEmail4_error').html('');
                $('#cMobile4_error').html('');
                $('#cPosition4_error').html('');
                $('#cFile4_error').html('');
                // Reset form (for any other fields)
                try {
                  $('#careerForm4')[0].reset();
                  console.log('Form reset completed');
                } catch(e) {
                  console.log('Form reset error:', e);
                }
                // Scroll to success message
                $('html, body').animate({
                  scrollTop: $('#success_message_4').offset().top - 100
                }, 500);
                // Hide success message after 5 seconds
                setTimeout(function() {
                  $('#success_message_4').addClass('d-none');
                }, 5000);
              } else {
                  alert('Form not submitted, please try again!');
              }
          },
          error: function(error) {
            $('.loader').hide();
              console.log(error);
              alert('An error occurred while submitting the form. Please try again.');
          }
      });
    }
  });
  $('#button_addon3').click(function(){
    let customer_name = $("#customer_email").val();
      if(customer_name == '')
      {
        alert('Please enter email address');
        return false
      }else if(!isValidEmail(customer_name)){
        alert('Please enter valid email address')
        return false;
      }
      setTimeout(function() {
        window.location.href = "/request-a-demo/?customer_name=" + encodeURIComponent(customer_name);
    }, 100);
  });
    //footer subcription
    $('#button_addon2').click(function(){
      var customer_name = $("input[name='customer_name']").val();
      if(customer_name == '')
      {
        alert('Please enter email address');
        return false
      }else if(!isValidEmail(customer_name)){
        alert('Please enter valid email address')
        return false;
      }
      setTimeout(function() {
        window.location.href = "/request-a-demo/?customer_name=" + encodeURIComponent(customer_name);
    }, 100);
    });
    $('#button_addon1').click(function(){
      var customer_name1 = $('#customer_name1').val();
      if(customer_name1 == '')
      {
        alert('Please enter email address');
        return false
      }else if(!isValidEmail(customer_name1)){
        alert('Please enter valid email address')
        return false;
      }
      setTimeout(function() {
        window.location.href = "/request-a-demo/?customer_name1=" + encodeURIComponent(customer_name1);
    }, 100);
    });
    //footer subcription end
    //hide flash message on demo modal
    $('#modal_flash_message').hide();
    //contact us form
    function isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }
    $('#mobile, #email, #full_name, #business_email, #fname, #b_mobile').on("cut copy paste",function(e) {
      e.preventDefault();
   });
    $('#contact_us').click(function(){
      var fullName = $('#full_name').val();
      var email = $('#email').val();
      var mobile = $('#mobile').val();
      var company_name = $('#company_name').val();
      var company_size = $('#company_size :selected').val();
      var service = $('#service :selected').val();
      var description = $('#description').val();
      var landingPageURL = sessionStorage.getItem('landingPageURL');
      var parsedData = JSON.parse(landingPageURL);
      var gclid = getParameterByName('gclid', parsedData['url']);
      var referrer = sessionStorage.getItem('referrer');
      var is_valid = true;
      var regex = /^\d{10,}$/;
      $('#full_name_error').html('');
      $('#email_error').html('');
      $('#mobile_error').html('');
      $('#company_name_error').html('');
      $('#service_error').html('');
      if(fullName == '')
      {
        $('#full_name_error').html('Please enter full name');
        is_valid = false
      }
      if(email == '')
      {
        $('#email_error').html('Please enter email address');
        is_valid = false;
      }else if(!isValidEmail(email)){
        $('#email_error').html('Please enter valid email address');
        is_valid = false;
      }
      if(mobile == '')
      {
        $('#mobile_error').html('Please enter phone number');
        is_valid = false;
      }else if (!regex.test(mobile)) {
        $('#mobile_error').html('Please enter valid phone number');
        is_valid = false;
      }
      if(company_name == '')
      {
        $('#company_name_error').html('Please enter company name');
        is_valid = false;
      }
      if(service == '')
      {
        $('#service_error').html('Please select looking for');
        is_valid = false;
      }
      var currentUrl = window.location.href;
      var segments = currentUrl.split('/').filter(segment => segment) ;
      
      if(is_valid)
      {
        $.ajaxSetup({
          headers: {
              'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
          }
        });
        $.ajax({
          url: '/contact-us-submit/',
          type: "POST",
          data: {'full_name':fullName,'email':email,'mobile':mobile,'company_name':company_name,'company_size':company_size,'service':service,'description':description, 'landingPageURL':parsedData['url'], 'current_page_url': window.location.href, 'gclid':gclid, 'referrer':referrer},
          success: function(response)
          {
            console.log($.parseJSON(response))
            if($.parseJSON(response)['data'] == 'success')
            {
              window.location.replace("/thankyou/");
            }else{
              alert('Form not submitted try again!')
            }
          }
        });
      }
    });
    $('#request_demo_page').click(function(){
      var fullName = $('#full_name').val();
      var email = $('#email').val();
      var mobile = $('#mobile').val();
      var company_name = $('#company_name').val();
      var company_size = $('#company_size :selected').val();
      var service = $('#service :selected').val();
      var description = $('#description').val();
      var landingPageURL = localStorage.getItem('landingPageURL');
      var is_valid = true;
      var regex = /^\d{10,}$/;
      $('#full_name_error').html('');
      $('#email_error').html('');
      $('#mobile_error').html('');
      $('#company_name_error').html('');
      $('#service_error').html('');
      if(fullName == '')
      {
        $('#full_name_error').html('Please enter full name');
        is_valid = false
      }
      if(email == '')
      {
        $('#email_error').html('Please enter email address');
        is_valid = false;
      }else if(!isValidEmail(email)){
        $('#email_error').html('Please enter valid email address');
        is_valid = false;
      }
      if(mobile == '')
      {
        $('#mobile_error').html('Please enter phone number');
        is_valid = false;
      }else if (!regex.test(mobile)) {
        $('#mobile_error').html('Please enter valid phone number');
        is_valid = false;
      }
      if(company_name == '')
      {
        $('#company_name_error').html('Please enter company name');
        is_valid = false;
      }
      if(service == '')
      {
        $('#service_error').html('Please select looking for');
        is_valid = false;
      }
      var landingPageURL = sessionStorage.getItem('landingPageURL');
      var parsedData = JSON.parse(landingPageURL);
      var gclid = getParameterByName('gclid', parsedData['url']);
      var referrer = sessionStorage.getItem('referrer');

      if (!$('#terms_condition').is(":checked"))
      {
        $('#terms_condition_error').html('Please agree terms and condition');
        is_valid = false;
      }
      if(is_valid)
      {
        $.ajaxSetup({
          headers: {
              'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
          }
        });
        $.ajax({
          url: '/contact-us-submit/',
          type: "POST",
          data: {'full_name':fullName,'email':email,'mobile':mobile,'company_name':company_name,'company_size':company_size,'service':service,'description':description, 'landingPageURL':parsedData['url'], 'current_page_url': window.location.href, 'gclid':gclid, 'referrer':referrer},
          success: function(response)
          {
            console.log($.parseJSON(response))
            if($.parseJSON(response)['data'] == 'success')
            {
              window.location.replace("/thankyou/");
            }else{
              alert('Form not submitted try again!')
            }
          }
        });
      }
    });
    //Request Demo Form
    $('#request_demo_submit').click(function(e) {
      e.preventDefault(); // Prevent default form submission
  
      var fname = $('#fname').val();
      var business_name = $('#business_name').val();
      var b_mobile = $('#b_mobile').val();
      var business_email = $('#business_email').val();
      var b_company_size = $('#b_company_size :selected').val();
      var services_interestes = $('#services_interestes :selected').val();
      var landingPageURL = sessionStorage.getItem('landingPageURL');
      var parsedData = JSON.parse(landingPageURL);
      var gclid = getParameterByName('gclid', parsedData['url']);
      var referrer = sessionStorage.getItem('referrer');
      var is_valid = true;
      var regex = /^\d{10,}$/;
      $('#fname_error').html('');
      $('#business_name_error').html('');
      $('#b_mobile_error').html('');
      $('#business_email_error').html('');
      $('#services_interestes_error').html('');
  
      if (fname == '') {
          $('#fname_error').html('Please enter full name');
          is_valid = false;
      }
      if (business_name == '') {
          $('#business_name_error').html('Please enter business name');
          is_valid = false;
      }
      if (b_mobile == '') {
          $('#b_mobile_error').html('Please enter phone number');
          is_valid = false;
      }else if(!regex.test(b_mobile)) {
          $('#b_mobile_error').html('Please enter valid phone number');
          is_valid = false;
      }
      if (business_email == '') {
          $('#business_email_error').html('Please enter email address');
          is_valid = false;
      } else if (!isValidEmail(business_email)) {
          $('#business_email_error').html('Please enter a valid email address');
          is_valid = false;
      }
      if (services_interestes == '') {
          $('#services_interestes_error').html('Please select service');
          is_valid = false;
      }
  
      if (is_valid) {
          var csrfToken = $('meta[name="csrf-token"]').attr('content');
  
          $.ajax({
              url: '/request-demo-submit/',
              type: 'POST',
              data: {
                  '_token': csrfToken,
                  'full_name': fname,
                  'email': business_email,
                  'mobile': b_mobile,
                  'company_name': business_name,
                  'company_size': b_company_size,
                  'service': services_interestes,
                  'landingPageURL':parsedData['url'],
                  'current_page_url': window.location.href,
                  'gclid':gclid,
                  'referrer': referrer
              },
              success: function(response) {
                  console.log(response);
                  if ($.parseJSON(response).data === 'success') {
                    window.location.href = "/thankyou/";
                    // $('#modal_flash_message').show().html('Form submitted successfully, we will get in touch with you shortly!');
                    // // $('#modal_flash_message').html('Form submitted successfully, we will get in touch with you shortly!')
                    // setTimeout(
                    //   function() 
                    //   {
                    //     $('#request_demo_form')[0].reset();
                    //     $('#exampleModal').modal('hide');
                    //     $('#modal_flash_message').hide();
                    //   }, 5000);
                  } else {
                      alert('Form not submitted, please try again!');
                  }
              },
              error: function(error) {
                  console.log(error);
                  alert('An error occurred while submitting the form. Please try again.');
              }
          });
      }
  });
    //whatsapp generated link
    // $('#whatsapp_number').focusout(function() {
    //   if($('#whatsapp_number').val() == 10 || $('#whatsapp_number').val() == 12){
    //     return true;
    //   }else{
    //     alert('Please enter 10 or 12 digit number');
    //     return false;
    //   }
    // });
    $('#chat_link').click(function(){
      var mobile_number = $('#whatsapp_number').val();
      var whatsapp_text = $('#whatsapp_text').val();
      $('#mobile_error').html('');
      if(mobile_number == ''){
        $('#mobile_error').html('Enter Valid Mobile Number');
        return false;
      }else if(mobile_number.length < 10){
        $('#mobile_error').html('Please enter 10 digit number');
        return false;
      }else if(mobile_number.length > 12){
        $('#mobile_error').html('Please enter upto 12 digit number');
        return false;
      }else{
        var htm = '<p class="text-black h5 fw-bold px-4">Chat to link is here</p>'
              + '<p class="text-black h5 fw-bold mx-4 border border-dark" id="copy_text">https://wa.me/'+mobile_number+'?text='+whatsapp_text+'</p>'
              + '<button class="btn rounded btn-dark ms-4" onclick="copyToClipboard(\'#copy_text\')" id="copied">Copy to Clipboard</button>'
              + '<button class="btn rounded btn-dark ms-4"><a class="text-decoration-none text-white" target="_blank" href="https://wa.me/'+mobile_number+'?text='+whatsapp_text+'">Open On whatsapp</a></button>'
        $('#whatsapp_generated').html(htm);
      }
    });
    //mobile number hover
    $('.box').hover(function(){
      $('#box').html('+919289902218');
      $('#box').css({"padding":"10px 159px"});
    },
    function(){
      $('#box').html('We Are Just A Call Away At');
      $('#box').css({"padding":"10px 50px"});
    }
    );
    $('#lets_talk').hover(function(){
      $('#box').html('919289902218');
      $('#box').css({"padding":"10px 159px"});
    },
    function(){
      $('#box').html('We Are Just A Call Away At');
      $('#box').css({"padding":"10px 50px"});
    }
    );
    //nav hover
    
    $('#voice').hover(function(){
      $('.voice-hover').addClass('bg-green')
      $('.voice-hover').removeClass('bg-light')
      $('.voice-hover a').addClass('text-white')
      $('.voice-hover a').removeClass('text-black')
      $('.voice-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Voice-White.png");
      $('.artificial-hover').addClass('bg-light')
      $('.artificial-hover').removeClass('bg-green')
      $('.artificial-hover a').addClass('text-black')
      $('.artificial-hover a').removeClass('text-white')
      $('.artificial-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Artificial Intelligence-Black.png");
      $('.messaging-hover').addClass('bg-light')
      $('.messaging-hover').removeClass('bg-green')
      $('.messaging-hover a').addClass('text-black')
      $('.messaging-hover a').removeClass('text-white')
      $('.messaging-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Messaging-Black.png");
      $('.api-hover').addClass('bg-light')
      $('.api-hover').removeClass('bg-green')
      $('.api-hover a').addClass('text-black')
      $('.api-hover a').removeClass('text-white')
      $('.api-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/API-Black.png");
      $('.new-menu').removeAttr("style")
      $('.voice-sub-menus').removeAttr("style")
      $('.voice-sub-menus').css('width', '494px')
      $('.new-menu').css('min-width', '830px');
        $('#show_on_hover').empty();
        var htm = '<div class="col-md-6 pt-md-3"><nav class="nav lh-1">'
        + '<a href="/multi-level-ivr-solution/" class="text-decoration-none sub-menu-link nav-link">Multi Level IVR</a>'
        + '<a href="/ivr-service/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>IVR Service</a>'
        + '<a href="/ivr-system/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>IVR System</a>'
        + '<a href="/ivr-blaster/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>IVR Blaster</a>'
        + '<a href="/ivr-number/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>IVR Number</a>'
        + '<a href="/office-ivr-solutions/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>Office IVR Solutions</a>'
        + '<a href="/call-center-ivr/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>Call Center IVR</a>'
        + '<a href="/missed-call-service/" class="text-decoration-none sub-menu-link nav-link mt-md-2">Missed Call Services</a>'
        + '<a href="/missed-call-alerts-service/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>Missed Call Alerts</a>'
        + '<a href="/virtual-phone-number/" class="text-decoration-none sub-menu-link nav-link mt-md-2">Virtual Phone Number</a>'
        + '<a href="/buy-virtual-number/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>Buy Virtual Number</a>'
        + '</nav>'
        + '</div>'
        + '<div class="col-md-6 pt-md-3"><nav class="lh-1">'
        + '<a href="/cloud-call-center/" class="text-decoration-none sub-menu-link nav-link">Cloud Call Center</a>'
        + '<a href="/vaktel-auto-dial-software/" class="lh-base text-black text-decoration-none hover-color nav-link"><div class="d-flex"><i class="fa-solid fa-caret-right ms-1 pe-2 pt-1"></i><p class="end-menu m-0">Vaktel Auto Dial Software</p></div></a>'
        + '<a href="/call-center-dialer/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>Call Center Dialer</a>'
        + '<a href="/outbound-calls/" class="text-decoration-none sub-menu-link nav-link">Outbound Calls</a>'
        + '<a href="/automated-phone-calls/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>Automated Phone Calls</a>'
        + '<a href="/outbound-calling-software/" class="lh-base text-black text-decoration-none hover-color end-menu nav-link"><div class="d-flex"><i class="fa-solid fa-caret-right ms-1 pe-2 pt-1"></i><p class="end-menu m-0">Outbound Calling Software</p></div></a>'
        + '<a href="/voice-broadcasting/" class="text-black text-decoration-none hover-color end-menu nav-link"><i class="fa-solid fa-caret-right ms-1 pe-2"></i>Voice Broadcasting</a>'
        + '<a href="/number-masking/" class="text-decoration-none sub-menu-link nav-link">Number Masking Solution</a>'
        + '<a href="/click-to-call/" class="text-decoration-none sub-menu-link nav-link">Click To Call Solution</a>'
        + '<a href="/toll-free-number/" class="text-decoration-none sub-menu-link nav-link">Toll Free Number</a>'
        + '<a href="/truecaller-verified-business/" class="text-decoration-none sub-menu-link nav-link">Truecaller</a>'
        + '</nav>'
        + '</div>';
        $('#show_on_hover').html(htm);
      });
      
      $('#artificial_inteligence').hover(function(){
        $('.artificial-hover').removeClass('bg-light')
        $('.artificial-hover').addClass('bg-green')
        $('.artificial-hover a').removeClass('text-black')
        $('.artificial-hover a').addClass('text-white')
        $('.artificial-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Artificial Intelligence-White.png");
        $('.voice-hover').removeClass('bg-green')
        $('.voice-hover').addClass('bg-light')
        $('.voice-hover a').addClass('text-black')
        $('.voice-hover a').removeClass('text-white')
        $('.voice-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Voice-Black.png");
        $('.messaging-hover').addClass('bg-light')
        $('.messaging-hover').removeClass('bg-green')
        $('.messaging-hover a').addClass('text-black')
        $('.messaging-hover a').removeClass('text-white')
        $('.messaging-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Messaging-Black.png");
        $('.new-menu').removeAttr("style")
        $('.voice-sub-menus').removeAttr("style")
        $('.new-menu').css('min-width', '515px');
        $('.voice-sub-menus').css('width', '175px')
        $('#show_on_hover').empty();
        var htm = '<div class="col-md-12 pt-md-3"><ul class="list-unstyled">'
                  + '<li class="pb-md-3"><a href="/chat-bot/" class="text-decoration-none sub-menu-link">ChatBot</a></li>'
                  + '<li class="pb-md-3"><a href="/voice-bot/" class="text-decoration-none sub-menu-link">VoiceBot</a></li>'
                  + '<li class="pb-md-3"><a href="/speech-analytics/" class="text-decoration-none sub-menu-link">Speech Analytics</a></li>'
                  + '<li class="pb-md-3"><a href="/text-to-speech/" class="text-decoration-none sub-menu-link">Text To Speech</a></li>'
                  + '</ul>'
                  + '</div>';
                  $('#show_on_hover').html(htm);
      });
      $('#messaging').hover(function(){
        $('.messaging-hover').removeClass('bg-light')
        $('.messaging-hover').addClass('bg-green')
        $('.messaging-hover a').removeClass('text-black')
        $('.messaging-hover a').addClass('text-white')
        $('.messaging-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Messaging-White.png");
        $('.artificial-hover').addClass('bg-light')
        $('.artificial-hover').removeClass('bg-green')
        $('.artificial-hover a').addClass('text-black')
        $('.artificial-hover a').removeClass('text-white')
        $('.artificial-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Artificial Intelligence-Black.png");
        $('.api-hover').addClass('bg-light')
        $('.api-hover').removeClass('bg-green')
        $('.api-hover a').addClass('text-black')
        $('.api-hover a').removeClass('text-white')
        $('.api-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/API-Black.png");
        $('.new-menu').removeAttr("style")
        $('.voice-sub-menus').removeAttr("style")
        $('.new-menu').css('min-width', '570px');
        $('.voice-sub-menus').css('width', '230px')
        $('#show_on_hover').empty();
        var htm = '<div class="col-md-12"><ul class="list-unstyled">'
                  + '<li class="py-md-3"><a href="/promotional-sms/" class="text-decoration-none sub-menu-link">Promotional SMS</a></li>'
                  + '<li class=""><a href="/transactional-sms/" class="text-decoration-none sub-menu-link">Transactional SMS</a></li>'
                  + '<li class="py-md-3"><a href="/rcs-business-messaging/" class="text-decoration-none sub-menu-link">RCS Business Messaging</a></li>'
                  + '<li class=""><a href="/sms-solutions/" class="text-decoration-none sub-menu-link">SMS Solutions</a></li>'
                  + '</ul>'
                  '</div>';
                  $('#show_on_hover').html(htm);
      });
      $('#api').hover(function(){
        $('.api-hover').removeClass('bg-light')
        $('.api-hover').addClass('bg-green')
        $('.api-hover a').removeClass('text-black')
        $('.api-hover a').addClass('text-white')
        $('.api-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/API-White.png");
        $('.messaging-hover').addClass('bg-light')
        $('.messaging-hover').removeClass('bg-green')
        $('.messaging-hover a').addClass('text-black')
        $('.messaging-hover a').removeClass('text-white')
        $('.messaging-hover img').attr("src", "https://app.vaktel.in/Nav-Icons/Messaging-Black.png");
        $('.new-menu').removeAttr("style")
        $('.voice-sub-menus').removeAttr("style")
        $('.new-menu').css('min-width', '570px');
        $('.voice-sub-menus').css('width', '230px')
        $('#show_on_hover').empty();
        var htm = '<div class="col-md-12 pt-md-3"><ul class="list-unstyled">'
                  + '<li><a href="/verification-api/" class="text-decoration-none sub-menu-link">Verification API</a></li>'
                  + '<li class="hover-color"><a href="/phone-verification-api/" class="text-decoration-none end-menu ps-1"><i class="fa-solid fa-caret-right pe-2"></i>Phone Verification API</a></li>'
                  + '<li class="py-md-3"><a href="/messaging-api/" class="text-decoration-none sub-menu-link">Messaging API</a></li>'
                  + '<li class="pb-md-3"><a href="/whatsapp-business-solutions/" class="text-decoration-none sub-menu-link">WhatsApp Business API</a></li>'
                  + '<li class="pb-md-3"><a href="/calling-api/" class="text-decoration-none sub-menu-link">Calling API</a></li>'
                  + '</ul>'
                  + '</div>';
                  $('#show_on_hover').html(htm);
      });
      $('.left-business-first').hover(function(){
        $('.business-text-1').css('display',"block");
        $('.left-business-first').css('border-radius',"26px");
        $('.left-business-first').css('background',"linear-gradient(352deg, #40A37C 50.3%, rgba(0, 0, 0, 0.68) 93.98%)");
      },
      function(){
        $('.business-text-1').css('display',"none");
        $('.left-business-first').addClass('text-center');
        $('.left-business-first').css('background',"none");
        var htm = '<a href="/speech-analytics/" class="text-decoration-none"><img class="img-fluid" src="/uploads/image/Homepage Icons/Speech-Analytics-As-A-Platform.png" alt="Speech-Analytics-As-A-Platform" title="Speech-Analytics-As-A-Platform">'
                + '<h3 class="pt-2 h6 text-white business-heading">Speech Analytics As A Platform</h3>'
                + '<p class="business-text-1 text-white business-para">Analyze phone calls for enhanced business intelligence. Learn customer sentiments and intent. Strengthen strategic </p>'
                + '</a>';
                $('.left-business-first').html(htm)
      }
      );
      $('.left-business-second').hover(function(){
        $('.business-text-2').css('display',"block");
        $('.left-business-second').css('border-radius',"26px");
        $('.left-business-second').css('background',"linear-gradient(352deg, #40A37C 50.3%, rgba(0, 0, 0, 0.68) 93.98%)");
      },
      function(){
        $('.business-text-2').css('display',"none");
        $('.left-business-second').addClass('text-center');
        $('.left-business-second').css('background',"none");
        var htm = '<a href="/text-to-speech/" class="text-decoration-none"><img class="img-fluid" src="/uploads/image/Homepage Icons/Personalized-Automated-Text-To-Speech.png" alt="Personalized-Automated-Text-To-Speech" title="Personalized-Automated-Text-To-Speech">'
                + '<h3 class="pt-2 h6 text-white business-heading">Personalized Automated Text-To-Speech</h3>'
                + '<p class="business-text-2 text-white business-para">Enhance your customers experience with customized, human-like voice messages with empathy.</p>'
                + '</a>';
                $('.left-business-second').html(htm)
      }
      );
      $('.left-business-third').hover(function(){
        $('.business-text-3').css('display',"block");
        $('.left-business-third').css('border-radius',"26px");
        $('.left-business-third').css('background',"linear-gradient(352deg, #40A37C 50.3%, rgba(0, 0, 0, 0.68) 93.98%)");
      },
      function(){
        $('.business-text-3').css('display',"none");
        $('.left-business-third').addClass('text-center');
        $('.left-business-third').css('background',"none");
        var htm = '<a href="/voice-bot/" class="text-decoration-none"><img class="img-fluid" src="/uploads/image/Homepage Icons/AI-Powered-Bots.png" alt="AI-Powered-Bots" title="AI-Powered-Bots">'
                + '<h3 class="pt-2 h6 text-white business-heading">AI-Powered Bots</h3>'
                + '<p class="business-text-3 text-white business-para">Conversational AI-powered voicebots / Chatbots enable conversation automation for support, lead generation, and more. Deliver omnichannel</p>'
                + '</a>';
                $('.left-business-third').html(htm)
      }
      );
      $('.right-business-first').hover(function(){
        $('.business-text-4').css('display',"block");
        $('.right-business-first').css('border-radius',"26px");
        $('.right-business-first').css('background',"linear-gradient(352deg, #40A37C 50.3%, rgba(0, 0, 0, 0.68) 93.98%)");
      },
      function(){
        $('.business-text-4').css('display',"none");
        $('.right-business-first').addClass('text-center');
        $('.right-business-first').css('background',"none");
        var htm = '<a href="/promotional-sms/" class="text-decoration-none"><img class="img-fluid" src="/uploads/image/Homepage Icons/Launch-SMS-Promotions.png" alt="Launch-SMS-Promotions" title="Launch-SMS-Promotions">'
                + '<h3 class="pt-2 h6 text-white">Launch SMS Promotions</h3>'
                + '<p class="business-text-4 text-white business-para">Send product updates, discounts, offers, and more to millions of customers within minutes.  Our key features</p>'
                + '</a>';
                $('.right-business-first').html(htm)
      }
      );
      $('.right-business-second').hover(function(){
        $('.business-text-5').css('display',"block");
        $('.right-business-second').css('border-radius',"26px");
        $('.right-business-second').css('background',"linear-gradient(352deg, #40A37C 50.3%, rgba(0, 0, 0, 0.68) 93.98%)");
      },
      function(){
        $('.business-text-5').css('display',"none");
        $('.right-business-second').addClass('text-center');
        $('.right-business-second').css('background',"none");
        var htm = '<a href="/transactional-sms/" class="text-decoration-none"><img class="img-fluid" src="/uploads/image/Homepage Icons/Transactional-SMS.png" alt="Transactional-SMS" title="Transactional-SMS">'
                + '<h3 class="pt-2 h6 text-white">Transactional SMS</h3>'
                + '<p class="business-text-5 text-white business-para">Deliver transactional notifications, offers, and OTPs safely and timely to your customers cell phones! </p>'
                + '</a>';
                $('.right-business-second').html(htm)
      }
      );
      $('.right-business-third').hover(function(){
        $('.business-text-6').css('display',"block");
        $('.right-business-third').css('border-radius',"26px");
        $('.right-business-third').css('background',"linear-gradient(352deg, #40A37C 50.3%, rgba(0, 0, 0, 0.68) 93.98%)");
      },
      function(){
        $('.business-text-6').css('display',"none");
        $('.right-business-third').addClass('text-center');
        $('.right-business-third').css('background',"none");
        var htm = '<a href="/whatsapp-business-solutions/" class="text-decoration-none"><img class="img-fluid" src="/uploads/image/Homepage Icons/WhatsApp-Business-API.png" alt="WhatsApp-Business-API" title="WhatsApp-Business-API">'
                + '<h3 class="pt-2 h6 text-white">WhatsApp Business API</h3>'
                + '<p class="business-text-6 text-white business-para">Use WhatsApp to boost operational efficiency, engagement, and to deploy an end-to-end communication platform.</p>'
                + '</a>';
                $('.right-business-third').html(htm)
      }
      );
    //nav hover end
    //carousel
    if (window.matchMedia("(min-width: 769px)").matches){
      $('.carousel .carousel-item').each(function(){
          var minPerSlide = 4;
          var next = $(this).next();
          if (!next.length) {
          next = $(this).siblings(':first');
          }
          next.children(':first-child').clone().appendTo($(this));
          
          for (var i=0;i<minPerSlide;i++) {
              next=next.next();
              if (!next.length) {
                  next = $(this).siblings(':first');
                }
              
              next.children(':first-child').clone().appendTo($(this));
          }
      });
    }
    //carousel end
});
function copyToClipboard(element) {
  var $temp = $("<input>");
  $("body").append($temp);
  $temp.val($(element).text()).select();
  document.execCommand("copy");
  $temp.remove();
  $('#copied').html('Copied to Clipboard');
}
//fixed header
$(window).scroll(function () {
  // console.log($(window).scrollTop())
  if ($(window).scrollTop() > 55) {
    $('.navbar-head').addClass('navbar-fixed');
  }
  if ($(window).scrollTop() < 56) {
    $('.navbar-head').removeClass('navbar-fixed');
  }
  // if ($(window).scrollTop() > 599) {
  //   $('.sidebar').addClass('sidebar-fixed');
  // }
  // if ($(window).scrollTop() < 599) {
  //   $('.sidebar').removeClass('sidebar-fixed');
  // }
});
// window.addEventListener('scroll', function() {
//   var sidebar = document.getElementById('sidebar');
//   var content = document.getElementById('content');
//   var scrollY = window.scrollY || window.pageYOffset;
//   sidebar.style.top = '100px';
//   if (scrollY > sidebar.offsetTop && $(window).scrollTop() > 599) {
//     sidebar.style.position = 'fixed';
   
//   } else if($(window).scrollTop() < 599){
//     sidebar.style.position = 'sticky';
//     sidebar.style.top = '';
//   }

//   content.style.marginLeft = sidebar.offsetWidth + 'px';
// });

// Example starter JavaScript for disabling form submissions if there are invalid fields
(function () {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  var forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.prototype.slice.call(forms)
    .forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault()
          event.stopPropagation()
        }

        form.classList.add('was-validated')
      }, false)
    })
})()
function getParameterByName(name, url) {
  name = name.replace(/[\[\]]/g, "\\$&");
  var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
      results = regex.exec(url);
  if (!results) return null;
  if (!results[2]) return '';
  return decodeURIComponent(results[2].replace(/\+/g, " "));
}