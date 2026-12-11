//var $j = jQuery.noConflict();
jQuery(document).ready(function($) {  // Opening jQuery this way allows for the use of the '$' vs having to change it to the word 'jQuery'
  
  
  // This is the javascript to stops the default click beahvior and replaces it with a tap funtionality on ipad and other small touch devices 
  if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
    $(".menu li a").each(function() {
          if ($(this).next().length > 0) {
            $(this).addClass("parent");
        };
      });
    
    $(".parent").click(function(event) {
      event.preventDefault();
      $(this).unbind('click');
    });
  }
  

  // This is the javascript to control the drawer menu behavior
  $(function() {
    $("#drawer-menu").mmenu({
      extensions: ['pageshadow'],
      offCanvas: {
               position  : "right",
            },
      configuration: {
          menuNodetype: "div",
          pageNodetype: '<footer>'
        }
    });
  });


$(document.links).filter(function() {
  return (this.protocol === 'http:' || this.protocol === 'https:') &&
         this.hostname !== window.location.hostname;
}).attr('target', '_blank');
  

  // Functions adds the collapsing archive behavior to archive list in sidebar
  $('#blogArchiveList > ul > li:has(ul)').addClass("has-sub");
  $('#blogArchiveList > ul > li a').click(function() {
    var checkElement = $(this).next();
    
    $('#blogArchiveList li').removeClass('active');
      $(this).closest('li').addClass('active');
    
    
    if((checkElement.is('ul')) && (checkElement.is(':visible'))) {
      $(this).closest('li').removeClass('active');
      checkElement.slideUp('normal');
  }

  if((checkElement.is('ul')) && (!checkElement.is(':visible'))) {
    $('#blogArchiveList ul ul:visible').slideUp('normal');
    checkElement.slideDown('normal');
  }

  if (checkElement.is('ul')) {
    return false;
  } else {
    return true;  
  }
  });


  // Functions add class affix for navbar that sticks on scroll
  /*$('#navigation').affix({
    offset: {
      top: 175,
      bottom: function () {
        return (this.bottom = $('.footer').outerHeight(true))
      }
    }
  });*/


  // Functions add class to allow for responsive videos
  $(function() {
   // Run code for each element
   $('.embed-responsive iframe').addClass('embed-responsive-item');
  });
  
// THIS SECTION MAKES THE PADDING AT THE TOP OF THE PAGE ADJUST TO THE NAV BAR HEIGHT

$("#navigation.fixed").addClass('affix-top')

$( "#myCarousel .active .slideDesc" ).each(function() {
	var newHeight = 0, $this = $( this );
	$.each( $this.children(), function() {
		newHeight += $( this ).height();
	});
	$this.height( newHeight );
});		

equalheight = function (container) {
  var currentRow = { cols: [], h: 0 };
  var topPostion = -1;
  $(container).each(function () {
       var $el = $(this);
       $($el).height('auto')
       if (topPostion != $el.position().top) {
            for (var j = 0; j < currentRow.cols.length; j++) {
                currentRow.cols[j].height(currentRow.h);
            }
            topPostion = $el.position().top;
            currentRow = { cols: [], h: 0 };
        }
        currentRow.cols.push($el);
        if ($el.height() > currentRow.h) {
            currentRow.h = $el.height();
        }

  });
  for (var j = 0; j < currentRow.cols.length; j++) {
       currentRow.cols[j].height(currentRow.h);
  }
}
$(window).load(function() {
     equalheight('.equal_height');
     equalheight('.equal_height_two');
     equalheight('.equal_height_three');
     equalheight('.equal_height_four');
});

$(window).resize(function(){
     equalheight('.equal_height');
     equalheight('.equal_height_two');
     equalheight('.equal_height_three');
     equalheight('.equal_height_four');
});  


$(window).scroll(function() {
	if($(this).scrollTop() < 175){} else {
		$("#navigation.fixed").addClass('affix');
		$("#navigation.fixed").removeClass('affix-top');
	} 
	if($(this).scrollTop() >= 175){} else {
		$("#navigation.fixed").addClass('affix-top');
		$("#navigation.fixed").removeClass('affix');
	}        
});

$(window).resize(function() {	
	
	$( "#myCarousel .active .slideDesc" ).each(function() {
		var newHeight = 0, $this = $( this );
		$.each( $this.children(), function() {
			newHeight += $( this ).height();
		});
		$this.height( newHeight );
	});	
	
}).resize();

$('#myCarousel').on('slid.bs.carousel', function() {
	$( "#myCarousel .active .slideDesc" ).each(function() {
		var newHeight = 0, $this = $( this );
		$.each( $this.children(), function() {
			newHeight += $( this ).height();
		});
		$this.height( newHeight );
	});	
});

function loadMore(paged) {
	$.ajax({
	type: 'POST',
	url: '/wp-admin/admin-ajax.php',
	dataType: 'json',
	data: {
		action: 'mc_load_more',
		paged,
	},
	success: function (res) {
		if (paged >= res.max) { 
			$('#load-more').addClass('hidden');
			$('#load-more').removeClass('not-hidden');
		} else {
			$('#load-more').addClass('not-hidden');
			$('#load-more').removeClass('hidden');
		}
		$('.publication-list').append(res.html); 
	}
	});
}
let newPage = 1;
$('#load-more').on('click', function(){
  loadMore(newPage + 1);
  newPage++;
});

function loadMoreProject(paged) {
	$.ajax({
	type: 'POST',
	url: '/wp-admin/admin-ajax.php',
	dataType: 'json',
	data: {
		action: 'mc_load_more_project',
		paged,
	},
	success: function (res) {
		if (paged >= res.max) { 
			$('#load-more-project').addClass('hidden');
			$('#load-more-project').removeClass('not-hidden');
		} else {
			$('#load-more-project').addClass('not-hidden');
			$('#load-more-project').removeClass('hidden');
		}
		$('.project-list').append(res.html); 
	}
	});
}
let newPageProject = 1;
$('#load-more-project').on('click', function(){
	loadMoreProject(newPageProject + 1);
	newPageProject++;
});

function loadMoreResource(paged) {
	$.ajax({
	type: 'POST',
	url: '/wp-admin/admin-ajax.php',
	dataType: 'json',
	data: {
		action: 'mc_load_more_resource',
		paged,
	},
	success: function (res) {
		if (paged >= res.max) { 
			$('#load-more-resource').addClass('hidden');
			$('#load-more-resource').removeClass('not-hidden');
		} else {
			$('#load-more-resource').addClass('not-hidden');
			$('#load-more-resource').removeClass('hidden');
		}
		$('.resource-list').append(res.html); 
	}
	});
}
let newPageResource = 1;
$('#load-more-resource').on('click', function(){
	loadMoreResource(newPageResource + 1);
	newPageResource++;
});

function loadMoreEvent(paged) {
	$.ajax({
	type: 'POST',
	url: '/wp-admin/admin-ajax.php',
	dataType: 'json',
	data: {
		action: 'mc_load_more_event',
		paged,
	},
	success: function (res) {
		if (paged >= res.max) { 
			$('#load-more-event').addClass('hidden');
			$('#load-more-event').removeClass('not-hidden');
		} else {
			$('#load-more-event').addClass('not-hidden');
			$('#load-more-event').removeClass('hidden');
		}
		$('.event-list').append(res.html); 
	}
	});
}
let newPageevent = 1;
$('#load-more-event').on('click', function(){
	loadMoreEvent(newPageevent + 1);
	newPageevent++;
});

document.addEventListener('click', function (e) {
    var link = e.target.closest('.mm-menu .mm-listview a:not(.mm-next)');
    if (!link) return;

    var href = link.getAttribute('href');
    if (!href || href.charAt(0) === '#') return;

    e.preventDefault();
    e.stopImmediatePropagation();
    window.location.href = link.href;
}, true);

  /* 
  *  This section is the OLD lightslider stuff. Uncomment it if you need it.
  *
  */

/*if( /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {
    var slider = $('#lightSlider').lightSlider({
        pause: 6000,
        autoWidth: false,
        pager: false,
        loop:true,
        auto: true,
        controls: false,
        enableDrag: false,
		item: 1
    });
} else if( /iPad/i.test(navigator.userAgent) ) {
    var slider = $('#lightSlider').lightSlider({
        pause: 6000,
        autoWidth: false,
        pager: false,
        loop:true,
        auto: true,
        controls: false,
        enableDrag: false,
		item: 2
    });
} else {
    var slider = $('#lightSlider').lightSlider({
        pause: 6000,
        autoWidth: false,
        pager: false,
        loop:true,
        auto: true,
        controls: false,
        enableDrag: false,
		item: 5
    });
}
	
    $('#goToPrevSlide').on('click', function () {
        slider.goToPrevSlide();
    });
    $('#goToNextSlide').on('click', function () {
        slider.goToNextSlide();
    });*/

    //Add/remove a class to labels with checkboxes and radio buttons and style them
	$('label input[type=radio], label input[type=checkbox]').click(function() {
	  $('label:has(input:checked)').addClass('active');
	  $('label:has(input:not(:checked))').removeClass('active');
	});   

});

