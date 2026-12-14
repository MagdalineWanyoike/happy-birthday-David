$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});

$(document).ready(function(){
	var vw;

	function createSparkles() {
		var layer = $('#sparkle-layer');
		if (!layer.length) return;
		layer.empty();
		for (var s = 0; s < 42; s++) {
			var size = (3.5 + Math.random() * 5).toFixed(1) + "px";
			var left = (Math.random() * 100).toFixed(1) + "%";
			var dur = (9 + Math.random() * 7).toFixed(1) + "s";
			var delay = (Math.random() * 4.5).toFixed(1) + "s";
			var drift = ((Math.random() - 0.5) * 60).toFixed(0) + "px";
			var peak = (0.25 + Math.random() * 0.28).toFixed(2);
			$('<span class="sparkle-dot falling-shimmer"></span>').css({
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

	function positionBalloons() {
		var winW = $(window).width();
		vw = winW / 2;
		var step = Math.min(100, Math.max(44, Math.floor((winW - 60) / 7)));
		var offsets = [-3 * step, -2 * step, -1 * step, 0, 1 * step, 2 * step, 3 * step];
		var balloonScale = winW < 640 ? 0.58 : 1;
		for (var idx = 1; idx <= 7; idx++) {
			$('#b' + idx + idx).css({ transform: 'scale(' + balloonScale + ')', transformOrigin: 'top center' })
				.animate({ top: winW < 640 ? 115 : 150, left: vw + offsets[idx - 1] - (40 * balloonScale) }, 500);
		}
	}

	$(window).resize(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		positionBalloons();
	});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		createSparkles();
		$('body').addClass('lights-on peach');
		$('#david-portrait').css('opacity', 0).show().delay(450).animate({opacity: 1}, 1300);
		$(this).fadeOut('fast').promise().done(function(){
			$('#play').delay(900).fadeIn(1600);
		});
	});

	$('#play').click(function(){
		var audio = $('.song')[0];
		if (audio) audio.play();
		$('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').addClass('peach-after');
		$(this).fadeOut('fast').promise().done(function(){
			$('#bannar_coming').delay(900).fadeIn(1600);
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');
		$(this).fadeOut('fast').promise().done(function(){
			$('#balloons_flying').delay(900).fadeIn(1600);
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
		for (var i = 1; i <= 7; i++) {
			loopBalloon('#b' + i);
		}
		$(this).fadeOut('fast').promise().done(function(){
			$('#cake_fadein').delay(900).fadeIn(1600);
		});
	});

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('fast');
		$(this).fadeOut('fast').promise().done(function(){
			$('#light_candle').delay(900).fadeIn(1600);
		});
	});

	$('#light_candle').click(function(){
		if (typeof confetti === "function") {
			confetti({ particleCount: 65, spread: 65, origin: { y: 0.65 } });
		}
		$('.fuego').fadeIn('fast');
		$(this).fadeOut('fast').promise().done(function(){
			$('#wish_message').delay(900).fadeIn(1600);
		});
	});

	$('#wish_message').click(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		for (var i = 1; i <= 7; i++) {
			$('#b' + i).attr('id', 'b' + i + i);
		}
		positionBalloons();
		$('.balloons').css('opacity', '0.9');
		$('.balloons h2').fadeIn(600);
		$(this).fadeOut('fast').promise().done(function(){
			$('#story').css('display', 'inline-block').hide().fadeIn(400);
		});
	});

	$('#story').click(function(){
		if (typeof confetti === "function") {
			confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
		}
		$(this).fadeOut('slow');
		$('.cake').show();
		$('.fuego').show();

		var msgBox = $('.message');
		var col = msgBox.find('.col-md-12');
		var lines = col.find('p');

		if (!col.find('.message-track').length) {
			lines.wrapAll('<div class="message-track"></div>');
		}
		var track = col.find('.message-track');
		lines.removeClass('is-visible').addClass('rising-line').hide();

		var currentOffset = 230;
		track.css({ transform: 'translateY(' + currentOffset + 'px)', transition: 'none' });
		msgBox.fadeIn(600);

		var i = 0;

		function stepUpward() {
			if (i < lines.length) {
				var el = lines.eq(i);
				el.show();
				requestAnimationFrame(function() {
					el.addClass('is-visible');
				});

				var stepUp = (el.outerHeight(true) || 58) + 14;
				currentOffset -= stepUp;
				track.css({
					transition: 'transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)',
					transform: 'translateY(' + currentOffset + 'px)'
				});

				i++;
				setTimeout(stepUpward, 2000);
			} else {
				var trackHeight = track.outerHeight(true) || 600;
				var finalOffset = -(trackHeight - 130);
				track.css({
					transition: 'transform 3.5s ease-out',
					transform: 'translateY(' + finalOffset + 'px)'
				});
			}
		}

		setTimeout(stepUpward, 400);
	});
});
