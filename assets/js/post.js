$(document).ready(function(){

   $("a[data-toggle] > i").on('click', function(){
       	
       	if ($(this).hasClass("fas fa-caret-up")) {
    		$(this).attr("class", "fas fa-caret-down")
		} else { 
    		$(this).attr("class", "fas fa-caret-up")
		}
	});


   $(".close[data-toggle]").on('click', function(){
       	
       	var $target = $(this).attr("aria-controls")
       	var $caret = $("a[aria-controls="+$target+"] > i")
       	if ($caret.hasClass("fas fa-caret-up")) {
    		$caret.attr("class", "fas fa-caret-down")
		} else { 
    		$caret.attr("class", "fas fa-caret-up")
		}
	});

});


