/* ===== Trady 커뮤니티 목록 =====
 * 목록 HTML은 Thymeleaf가 서버에서 렌더링합니다.
 * board.css에 없는 #boardNav, #postList, .pcard 등을 JS로 만들지 않습니다.
 */
document.addEventListener('DOMContentLoaded', function() {
	'use strict';

	const run = function() {
		if (typeof window.tradyInitHeader === 'function') {
			window.tradyInitHeader('community');
		}
	};

	if (typeof window.tradyOnCategoriesReady === 'function') {
		window.tradyOnCategoriesReady(run);
	} else {
		run();
	}
});
