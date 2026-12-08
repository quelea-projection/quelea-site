// Change this value when a new Quelea release is published.
const queleaVersion = '2027.0';

document.querySelectorAll('[data-quelea-version]').forEach(function (element) {
	element.textContent = queleaVersion;
});
