var video;

window.addEventListener("DOMContentLoaded", function() {
	console.log("Good job opening the window");

	video = document.querySelector("#player1");
	var volumeDisplay = document.querySelector("#volume");
	var volumeSlider = document.querySelector("#slider");
	var muteButton = document.querySelector("#mute");

	// These are boolean attributes, so remove them as well as setting the properties.
	video.autoplay = false;
	video.loop = false;
	video.removeAttribute("autoplay");
	video.removeAttribute("loop");

	function updateVolume() {
		volumeDisplay.textContent = Math.round(video.volume * 100) + "%";
	}

	updateVolume();
	video.addEventListener("volumechange", updateVolume);

	document.querySelector("#play").addEventListener("click", function() {
		video.play();
		updateVolume();
	});

	document.querySelector("#pause").addEventListener("click", function() {
		video.pause();
	});

	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate = Number((video.playbackRate * 0.9).toFixed(5));
		console.log("Playback speed: " + video.playbackRate);
	});

	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate = Number((video.playbackRate / 0.9).toFixed(5));
		console.log("Playback speed: " + video.playbackRate);
	});

	document.querySelector("#skip").addEventListener("click", function() {
		var nextTime = video.currentTime + 10;
		video.currentTime = nextTime > video.duration ? 0 : nextTime;
		console.log("Video time: " + video.currentTime);
	});

	muteButton.addEventListener("click", function() {
		video.muted = !video.muted;
		muteButton.textContent = video.muted ? "Unmute" : "Mute";
	});

	volumeSlider.addEventListener("input", function() {
		video.volume = Number(volumeSlider.value) / 100;
		updateVolume();
	});

	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
	});

	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
	});
});

