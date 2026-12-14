$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});

$('document').ready(function(){

	setTimeout(function(){
		if ($('.loading').is(':visible')) {
			$('.loading').fadeOut('fast');
			$('.container').fadeIn('fast');
		}
	}, 1200);

	var vw;
	function positionBalloons() {
		vw = $(window).width()/2;
		var offsets = [-350, -250, -150, -50, 50, 150, 250, 350];
		for (var idx = 1; idx <= 8; idx++) {
			$('#b' + idx + idx).animate({top: 150, left: vw + offsets[idx - 1] - 40}, 500);
		}
	}

	$(window).resize(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7,#b8').stop();
		positionBalloons();
	});

	
	function createSparkles() {
		var layer = $('#sparkle-layer');
		if (!layer.length || layer.children().length > 0) return;
		for (var s = 0; s < 42; s++) {
			var size = (3.5 + Math.random() * 5).toFixed(1) + "px";
			var left = (Math.random() * 100).toFixed(1) + "%";
			var dur = (10 + Math.random() * 8).toFixed(1) + "s";
			var delay = (Math.random() * 6).toFixed(1) + "s";
			var drift = ((Math.random() - 0.5) * 50).toFixed(0) + "px";
			var peak = (0.20 + Math.random() * 0.25).toFixed(2);
			$('<span class="sparkle-dot"></span>').css({
				width: size,
				height: size,
				left: left,
				"--dur": dur,
				"--delay": delay,
				"--drift": drift,
				"--peak-opacity": peak
			}).appendTo(layer);
		}
	}
	createSparkles();

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('lights-on peach');
		$('#david-portrait').css('opacity', 0).show().delay(450).animate({opacity: 1}, 1300);
		$(this).fadeOut('fast').promise().done(function(){
			$('#play').fadeIn(400);
		});
	});
	});

	$('#play').click(function(){
		var audio = $('.song')[0];
		audio.play();
		$('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').addClass('peach-after');
		$(this).fadeOut('fast').promise().done(function(){
			$('#bannar_coming').fadeIn(400);
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('fast').promise().done(function(){
			$('#balloons_flying').fadeIn(400);
		});
	});

	function loopBalloon(selector) {
		var randleft = ($(window).width() - 100) * Math.random();
		var randtop = 450 * Math.random();
		$(selector).animate({left: randleft, bottom: randtop}, 10000, function(){
			loopBalloon(selector);
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top: -500}, 8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6,#b8').addClass('balloons-rotate-behaviour-two');
		for (var i = 1; i <= 8; i++) {
			loopBalloon('#b' + i);
		}
		$(this).fadeOut('fast').promise().done(function(){
			$('#cake_fadein').fadeIn(400);
		});
	});

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('fast');
		$(this).fadeOut('fast').promise().done(function(){
			$('#light_candle').fadeIn(400);
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('fast');
		$(this).fadeOut('fast').promise().done(function(){
			$('#wish_message').fadeIn(400);
		});
	});

	$('#wish_message').click(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7,#b8').stop();
		for (var i = 1; i <= 8; i++) {
			$('#b' + i).attr('id', 'b' + i + i);
		}
		positionBalloons();
		$('.balloons').css('opacity', '0.9');
		$('.balloons h2').fadeIn(600);
		$(this).fadeOut('fast').promise().done(function(){
			$('#story').fadeIn(400);
		});
	});

	$('#story').click(function(){
		if (typeof confetti === "function") {
			confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
		}
		$(this).fadeOut('slow');
		$('.cake').show();
		$('.fuego').show();
		$('.message').fadeIn(1000);

		var i = 0;
		var lines = $('.message p');
		lines.hide();
		function msgLoop() {
			if (i > 0) {
				lines.eq(i - 1).fadeOut(600);
			}
			if (i < lines.length) {
				lines.eq(i).delay(i === 0 ? 300 : 600).fadeIn(950, function(){
					i++;
					setTimeout(msgLoop, 1500);
				});
			} else {
				lines.last().fadeIn(950);
			}
		}
		msgLoop();
	});
});
