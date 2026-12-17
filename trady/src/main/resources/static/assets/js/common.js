/* ===== Trady 공통 스크립트 (common.js) =====
   - 헤더/푸터를 #site-header / #site-footer 에 주입
   - 헤더 드롭다운(알림/프로필/지역/카테고리) 동작
   - 페이지 공통 샘플 데이터(window.TRADY_DATA) 제공
   - 실제 서비스 연동 시 fetch 결과로 교체
   - 지역 선택 시 페이지 이동 없이 현재 페이지 유지
   - 선택 지역은 localStorage에 저장
   - 지역 변경 시 tradyRegionChanged 이벤트 발생
   - 지역 변경 후 tradyRegionDataRefresh 이벤트 발생
*/


/* =========================================================
   공통 샘플 데이터
   ========================================================= */

window.TRADY_DATA = window.TRADY_DATA || {

	user: {
		name: '홍길동',
		nickname: 'gildong',
		email: 'gildong@trady.com',
		phone: '010-1234-5678',
		region: '서울 강남구',
		rating: 4.3
	},

	items: [],

	categories: {},

	priceRanges: [
		{ name: '전체', lo: 0, hi: Infinity },
		{ name: '5만원 이하', lo: 0, hi: 50000 },
		{ name: '5만~10만원', lo: 50000, hi: 100000 },
		{ name: '10만~30만원', lo: 100000, hi: 300000 },
		{ name: '30만~50만원', lo: 300000, hi: 500000 },
		{ name: '50만원 이상', lo: 500000, hi: Infinity }
	],

	notifications: []

};


/* =========================================================
   공통 유틸
   ========================================================= */

window.TRADY = window.TRADY || {

	won: function(n) {
		var num = Number(n);

		if (isNaN(num)) {
			num = 0;
		}

		return num.toLocaleString() + '원';
	},

	param: function(k) {
		return new URLSearchParams(location.search).get(k);
	}

};


/* =========================================================
   안전한 HTML 출력용
   ========================================================= */

function tradyEscape(value) {

	if (value == null) {
		return '';
	}

	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');

}


/* =========================================================
   지역 공통 관리
   ========================================================= */


/* 현재 선택 지역 가져오기 */
function tradyGetRegion() {

	try {

		var saved =
			localStorage.getItem('trady_region');

		if (saved && saved.trim()) {
			return saved.trim();
		}

	} catch (e) { }

	return (
		window.TRADY_DATA &&
		window.TRADY_DATA.user &&
		window.TRADY_DATA.user.region
	) || '서울 강남구';

}


/* 지역 변경 이벤트 발생 */
function tradyDispatchRegionEvent(
	eventName,
	region
) {

	try {

		window.dispatchEvent(
			new CustomEvent(
				eventName,
				{
					detail: {
						region: region
					}
				}
			)
		);

	} catch (e) {

		try {

			var event =
				document.createEvent(
					'CustomEvent'
				);

			event.initCustomEvent(
				eventName,
				true,
				true,
				{
					region: region
				}
			);

			window.dispatchEvent(event);

		} catch (err) { }

	}

}


/* 지역 변경 */
function tradySetRegion(region) {

	if (!region) {
		return;
	}

	region =
		String(region)
			.trim();

	if (!region) {
		return;
	}


	/* localStorage 저장 */
	try {

		localStorage.setItem(
			'trady_region',
			region
		);

	} catch (e) { }


	/* 공통 데이터 반영 */
	if (
		window.TRADY_DATA &&
		window.TRADY_DATA.user
	) {

		window.TRADY_DATA.user.region =
			region;

	}


	/* 현재 헤더 지역명 변경 */
	var label =
		document.getElementById(
			'regionLabel'
		);

	if (label) {

		label.textContent =
			region;

	}


	/* 지역 메뉴 닫기 */
	var menu =
		document.getElementById(
			'regionMenu'
		);

	if (menu) {

		menu.classList.add(
			'hidden'
		);

		menu.style.display =
			'none';

	}


	/* 지역 변경 이벤트 */
	tradyDispatchRegionEvent(
		'tradyRegionChanged',
		region
	);


	/* 지역 데이터 갱신 이벤트 */
	tradyRefreshRegionData(
		region
	);

}


/* 지역 데이터 새로고침 */
function tradyRefreshRegionData(region) {

	if (!region) {

		region =
			tradyGetRegion();

	}


	tradyDispatchRegionEvent(
		'tradyRegionDataRefresh',
		region
	);

}


/* 지역 변경 이벤트 등록 */
function tradyOnRegionChanged(callback) {

	if (
		typeof callback !==
		'function'
	) {

		return;

	}


	window.addEventListener(
		'tradyRegionChanged',
		function(e) {

			var region = '';

			if (
				e &&
				e.detail
			) {

				region =
					e.detail.region ||
					'';

			}

			callback(region);

		}
	);

}


/* 지역 데이터 갱신 이벤트 등록 */
function tradyOnRegionDataRefresh(
	callback
) {

	if (
		typeof callback !==
		'function'
	) {

		return;

	}


	window.addEventListener(
		'tradyRegionDataRefresh',
		function(e) {

			var region = '';

			if (
				e &&
				e.detail
			) {

				region =
					e.detail.region ||
					'';

			}

			callback(region);

		}
	);

}


/* =========================================================
   카테고리
   관리자 CATEGORIES 테이블에서 로드
   ========================================================= */

window.__tradyCategoriesLoaded =
	false;

window.__tradyCategoryWaiters =
	window.__tradyCategoryWaiters ||
	[];


/* 카테고리 준비 완료 대기 */
function tradyOnCategoriesReady(
	callback
) {

	if (
		typeof callback !==
		'function'
	) {

		return;

	}


	if (
		window.__tradyCategoriesLoaded
	) {

		callback();

	} else {

		window.__tradyCategoryWaiters
			.push(callback);

	}

}


/* 카테고리 준비 완료 처리 */
function tradyFinishCategories() {

	window.__tradyCategoriesLoaded =
		true;


	var waiters =
		window.__tradyCategoryWaiters
			.slice();


	window.__tradyCategoryWaiters =
		[];


	waiters.forEach(
		function(fn) {

			try {

				fn();

			} catch (e) {

				console.error(
					'카테고리 대기 콜백 오류:',
					e
				);

			}

		}
	);

}


/* 카테고리 로드 */
function tradyLoadCategories() {

	fetch(
		'/api/categories',
		{
			method: 'GET',
			headers: {
				'Accept':
					'application/json'
			}
		}
	)

		.then(function(r) {

			if (!r.ok) {

				throw new Error(
					'카테고리 조회 실패'
				);

			}

			return r.json();

		})

		.then(function(list) {

			list =
				Array.isArray(list)
					? list
					: [];


			var byNum = {};


			list.forEach(
				function(c) {

					if (
						c &&
						c.cateNum != null
					) {

						byNum[
							c.cateNum
						] = c;

					}

				}
			);


			var majors =
				list
					.filter(
						function(c) {

							return (
								c &&
								c.parentNum == null
							);

						}
					)
					.sort(
						function(a, b) {

							return (
								Number(a.ord || 0) -
								Number(b.ord || 0)
							);

						}
					);


			var map = {};


			majors.forEach(
				function(m) {

					map[
						m.name
					] = [];

				}
			);


			list
				.filter(
					function(c) {

						return (
							c &&
							c.parentNum != null
						);

					}
				)
				.sort(
					function(a, b) {

						return (
							Number(a.ord || 0) -
							Number(b.ord || 0)
						);

					}
				)
				.forEach(
					function(sub) {

						var parent =
							byNum[
							sub.parentNum
							];


						if (
							parent &&
							map[parent.name]
						) {

							map[
								parent.name
							].push(
								sub.name
							);

						}

					}
				);


			window.TRADY_DATA.categories =
				map;


			tradyFinishCategories();

		})

		.catch(function(error) {

			console.error(
				'카테고리 로드 실패:',
				error
			);


			window.TRADY_DATA.categories =
				window.TRADY_DATA.categories ||
				{};


			tradyFinishCategories();

		});

}


tradyLoadCategories();


/* =========================================================
   헤더 마크업
   ========================================================= */

function tradyHeaderHTML(active) {

	var d =
		window.TRADY_DATA;

	var u =
		d.user;


	/* 저장된 지역 우선 */
	u.region =
		tradyGetRegion();


	var unread =
		(
			window.tradyNotifs ||
			d.notifications ||
			[]
		)
			.filter(
				function(n) {

					return n.unread;

				}
			)
			.length;


	function navCls(k) {

		return (
			'nav-tab' +
			(
				active === k
					? ' on'
					: ''
			)
		);

	}


	return '' +

		'<header class="hd">' +

		'<div class="hd-row1">' +

		'<a class="hd-logo" href="index.html">' +

		'<div class="mark">T</div>' +

		'<span class="name">Tra<b>dy</b></span>' +

		'</a>' +


		'<div style="position:relative">' +

		'<button class="region-btn" id="regionBtn">' +

		'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#D62F54" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +

		'<path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z"></path>' +

		'<circle cx="12" cy="10" r="3"></circle>' +

		'</svg>' +

		'<span id="regionLabel">' +

		tradyEscape(u.region) +

		'</span>' +

		'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a3939a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +

		'<polyline points="6 9 12 15 18 9"></polyline>' +

		'</svg>' +

		'</button>' +

		'<div class="dropdown hidden" id="regionMenu" style="top:50px;left:0;width:440px"></div>' +

		'</div>' +


		'<form class="search-box" id="searchForm" action="item-list.html" method="get">' +

		'<input name="q" placeholder="어떤 상품을 찾으세요?">' +

		'<button type="submit" aria-label="검색">' +

		'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round">' +

		'<circle cx="11" cy="11" r="7"></circle>' +

		'<line x1="21" y1="21" x2="16.5" y2="16.5"></line>' +

		'</svg>' +

		'</button>' +

		'</form>' +


		'<div class="hd-right">' +


		'<div style="position:relative">' +

		'<button class="icon-btn" id="bellBtn">' +

		'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5a4d50" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +

		'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>' +

		'<path d="M13.7 21a2 2 0 0 1-3.4 0"></path>' +

		'</svg>' +

		'<span class="dot hidden" id="notifDot"></span>' +

		'</button>' +

		'<div class="dropdown hidden" id="notifMenu" style="top:50px;right:0;width:344px"></div>' +

		'</div>' +


		'<a class="hd-tab ' +
		(active === 'chat' ? 'on' : '') +
		'" href="chat.html">' +

		'채팅' +

		'<span class="hd-badge hidden" id="chatBadge"></span>' +

		'</a>' +


		'<a class="hd-tab ' +
		(active === 'mypage' ? 'on' : '') +
		'" href="mypage.html">마이페이지</a>' +


		'<div class="hd-sep"></div>' +


		'<div style="position:relative">' +

		'<div class="hd-user" id="userBtn">' +

		'<div class="avatar">' +

		userSvg() +

		'</div>' +

		'<span class="uname">' +

		tradyEscape(u.name) +

		'님</span>' +

		'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#a3939a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +

		'<polyline points="6 9 12 15 18 9"></polyline>' +

		'</svg>' +

		'</div>' +


		'<div class="dropdown hidden" id="userMenu" style="top:48px;right:0;width:204px">' +

		'<div style="padding:15px 18px;border-bottom:1px solid #f4eef0">' +

		'<div class="user-menu-name" style="font-size:15px;font-weight:800">' +

		tradyEscape(u.name) +

		'</div>' +

		'<div class="user-menu-email" style="font-size:12.5px;color:#a3939a;margin-top:2px">' +

		tradyEscape(u.email) +

		'</div>' +

		'</div>' +


		'<div style="padding:6px">' +

		'<a href="mypage.html" style="display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:9px;font-size:14px;font-weight:600;color:#3a3133">' +

		'<span>👤</span>마이페이지' +

		'</a>' +

		'<a href="index.html" style="display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:9px;font-size:14px;font-weight:600;color:#D62F54">' +

		'<span>🚪</span>로그아웃' +

		'</a>' +

		'</div>' +

		'</div>' +

		'</div>' +

		'</div>' +

		'</div>' +


		'<div class="hd-row2">' +

		'<div style="position:relative;align-self:stretch">' +

		'<button class="cat-btn" id="catBtn">' +

		'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">' +

		'<line x1="3" y1="6" x2="21" y2="6"></line>' +

		'<line x1="3" y1="12" x2="21" y2="12"></line>' +

		'<line x1="3" y1="18" x2="21" y2="18"></line>' +

		'</svg>' +

		'카테고리' +

		'</button>' +

		'<div class="dropdown hidden" id="catMenu" style="top:46px;left:0"></div>' +

		'</div>' +


		'<a class="' +
		navCls('home') +
		'" href="index.html">홈</a>' +

		'<a class="' +
		navCls('market') +
		'" href="item-list.html">중고거래</a>' +

		'<a class="' +
		navCls('community') +
		'" href="board-list.html">커뮤니티</a>' +

		'<div class="hd-sep"></div>' +

		'<a class="quick" href="item-list.html?sort=best"><span class="qi">🏷️</span> 베스트</a>' +

		'<a class="quick" href="event.html"><span class="qi">🎫</span> 이벤트</a>' +

		'<div class="hot-wrap">' +

		'<span style="font-size:13px;color:#b0a6a8;white-space:nowrap">인기 검색어</span>' +

		'<a class="hot-chip" href="item-list.html?q=아이폰"><b style="opacity:.6">1</b>아이폰</a>' +

		'<a class="hot-chip" href="item-list.html?q=노트북"><b style="opacity:.6">2</b>노트북</a>' +

		'<a class="hot-chip" href="item-list.html?q=카메라"><b style="opacity:.6">3</b>카메라</a>' +

		'</div>' +

		'</div>' +

		'</header>';

}


/* =========================================================
   사용자 SVG
   ========================================================= */

function userSvg() {

	return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a3939a" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +

		'<circle cx="12" cy="8" r="4"></circle>' +

		'<path d="M4 21c0-4 4-6 8-6s8 2 8 6"></path>' +

		'</svg>';

}


/* =========================================================
   푸터
   ========================================================= */

function tradyFooterHTML() {

	return '' +

		'<footer class="ft">' +

		'<div class="ft-inner">' +

		'<div class="ft-col ft-brand">' +

		'<div class="name">Tra<b>dy</b></div>' +

		'<p>믿을 수 있는 중고 거래 플랫폼. 안전하고 즐거운 거래를 만들어갑니다.</p>' +

		'</div>' +


		'<div class="ft-col">' +

		'<h4>서비스</h4>' +

		'<a href="item-list.html">중고거래</a>' +

		'<a href="board-list.html">커뮤니티</a>' +

		'<a href="event.html">이벤트</a>' +

		'</div>' +


		'<div class="ft-col">' +

		'<h4>고객지원</h4>' +

		'<a href="/customer/notice/list">공지사항</a>' +

		'<a href="/customer/faq">자주 묻는 질문</a>' +

		'<a href="/customer/inquiry/list">1:1 문의</a>' +

		'</div>' +


		'<div class="ft-col">' +

		'<h4>회사</h4>' +

		'<a href="/policy.html#about">회사소개</a>' +

		'<a href="/policy.html#terms">이용약관</a>' +

		'<a href="/policy.html#privacy">개인정보처리방침</a>' +

		'</div>' +

		'</div>' +


		'<div class="ft-bottom">' +

		'<div>© 2026 Trady. All rights reserved.</div>' +

		'</div>' +

		'</footer>';

}


/* =========================================================
   알림
   ========================================================= */

window.tradyNotifs =
	window.tradyNotifs ||
	[];


function tradyNotifSeenAt() {

	try {

		return parseInt(
			localStorage.getItem(
				'trady_notif_seen'
			) || '0',
			10
		) || 0;

	} catch (e) {

		return 0;

	}

}


function tradyNotifIcon(title) {

	if (
		/채팅|메시지/.test(
			title || ''
		)
	) {

		return [
			'채팅',
			'#FBE8ED',
			'#D62F54'
		];

	}


	if (
		/후기/.test(
			title || ''
		)
	) {

		return [
			'후기',
			'#FCEEE3',
			'#E8722B'
		];

	}


	if (
		/댓글/.test(
			title || ''
		)
	) {

		return [
			'댓글',
			'#E7F0FB',
			'#2F7DD6'
		];

	}


	return [
		'알림',
		'#F1ECEE',
		'#8a7f82'
	];

}


function tradyNotifTime(ts) {

	var t =
		new Date(ts)
			.getTime();


	if (isNaN(t)) {
		return '';
	}


	var df =
		Math.floor(
			(
				Date.now() -
				t
			) / 1000
		);


	if (df < 60) {
		return '방금 전';
	}


	if (df < 3600) {

		return (
			Math.floor(
				df / 60
			) +
			'분 전'
		);

	}


	if (df < 86400) {

		return (
			Math.floor(
				df / 3600
			) +
			'시간 전'
		);

	}


	return (
		Math.floor(
			df / 86400
		) +
		'일 전'
	);

}


/* 알림 메뉴 */
function buildNotifMenu() {

	var seenAt =
		tradyNotifSeenAt();


	var rows =
		(
			window.tradyNotifs ||
			[]
		)
			.map(
				function(n) {

					var m =
						tradyNotifIcon(
							n.title
						);


					var created =
						new Date(
							n.createdAt
						).getTime();


					var unread =
						!isNaN(created) &&
						created > seenAt;


					var href =
						n.href ||
						'#';


					return '<a href="' +
						tradyEscape(href) +
						'" style="display:flex;gap:12px;padding:14px 18px;border-bottom:1px solid #f7f1f3;background:' +
						(
							unread
								? '#fdf6f8'
								: '#fff'
						) +
						'">' +

						'<div style="width:36px;height:36px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:' +
						m[1] +
						';color:' +
						m[2] +
						';font-size:11px;font-weight:800">' +

						tradyEscape(
							m[0]
						) +

						'</div>' +

						'<div style="flex:1;min-width:0">' +

						'<div style="font-size:13.5px;color:#3a3133;line-height:1.45">' +

						tradyEscape(
							n.text || ''
						) +

						'</div>' +

						'<div style="font-size:12px;color:#a3939a;margin-top:3px">' +

						tradyNotifTime(
							n.createdAt
						) +

						'</div>' +

						'</div>' +

						(
							unread
								?
								'<span style="width:8px;height:8px;border-radius:50%;background:#D62F54;flex-shrink:0;margin-top:6px"></span>'
								:
								''
						) +

						'</a>';

				}
			)
			.join('') ||


		'<div style="padding:34px 18px;text-align:center;color:#a3939a;font-size:13.5px">새 알림이 없어요</div>';


	return '<div style="display:flex;align-items:center;justify-content:space-between;padding:15px 18px;border-bottom:1px solid #f4eef0">' +

		'<span style="font-size:15px;font-weight:800">알림</span>' +

		'</div>' +

		'<div style="max-height:382px;overflow-y:auto">' +

		rows +

		'</div>';

}


/* =========================================================
   지역 메뉴
   ========================================================= */

function buildRegionMenu() {

	var R =
		window.TRADY_REGIONS ||
		{};


	var sidos =
		Object.keys(R);


	var el =
		document.getElementById(
			'regionMenu'
		);


	if (!el) {
		return;
	}


	if (!sidos.length) {

		el.innerHTML =
			'<div style="padding:30px;text-align:center;color:#a3939a;font-size:13px">지역 정보를 불러올 수 없습니다.</div>';

		el.style.display =
			'flex';

		return;

	}


	var currentRegion =
		tradyGetRegion();


	var cur =
		sidos[0];


	var matched =
		sidos.find(
			function(sido) {

				return (
					currentRegion
						.indexOf(sido) ===
					0
				);

			}
		);


	if (matched) {
		cur = matched;
	}


	function render(main) {

		var left =
			sidos
				.map(
					function(s) {

						return '<div data-sido="' +
							tradyEscape(s) +
							'" class="rg-sido" style="display:flex;align-items:center;padding:10px 13px;border-radius:9px;font-size:14px;cursor:pointer;' +

							(
								s === main
									?
									'background:#f6eef1;color:#D62F54;font-weight:700'
									:
									'color:#5a4d50'
							) +

							'">' +

							tradyEscape(s) +

							'</div>';

					}
				)
				.join('');


		var gus =
			(
				R[main] ||
				[]
			)
				.map(
					function(g) {

						var region =
							main +
							' ' +
							g;


						return '<a href="#" class="rg-gu" data-region="' +
							encodeURIComponent(
								region
							) +
							'" style="padding:9px 11px;border-radius:8px;font-size:13.5px;color:#4a4244">' +

							tradyEscape(g) +

							'</a>';

					}
				)
				.join('');


		return '<div style="width:150px;max-height:340px;overflow-y:auto;border-right:1px solid #f4eef0;padding:8px">' +

			left +

			'</div>' +

			'<div style="flex:1;max-height:340px;overflow-y:auto;padding:10px">' +

			'<div style="font-size:12px;font-weight:700;color:#a3939a;padding:6px 10px 8px">' +

			tradyEscape(main) +

			' · 시·군·구' +

			'</div>' +

			'<div style="display:grid;grid-template-columns:1fr 1fr;gap:3px">' +

			gus +

			'</div>' +

			'</div>';

	}


	function renderMenu(main) {

		el.innerHTML =
			render(main);

	}


	renderMenu(cur);


	el.style.display =
		'flex';


	/* 기존 이벤트 제거 후 새 이벤트 등록 */
	el.onmouseover =
		function(e) {

			var target =
				e.target.closest(
					'.rg-sido'
				);


			if (!target) {
				return;
			}


			var main =
				target.getAttribute(
					'data-sido'
				);


			if (!main) {
				return;
			}


			renderMenu(main);

		};


	el.onclick =
		function(e) {

			var target =
				e.target.closest(
					'.rg-gu'
				);


			if (!target) {
				return;
			}


			e.preventDefault();

			e.stopPropagation();


			var encoded =
				target.getAttribute(
					'data-region'
				);


			var region =
				decodeURIComponent(
					encoded || ''
				);


			if (!region) {
				return;
			}


			tradySetRegion(
				region
			);

		};

}


/* =========================================================
   카테고리 메뉴
   ========================================================= */

function buildCatMenu() {

	var C =
		window.TRADY_DATA.categories ||
		{};


	var majors =
		Object.keys(C);


	var el =
		document.getElementById(
			'catMenu'
		);


	if (!el) {
		return;
	}


	if (!majors.length) {

		el.innerHTML =
			'<div style="padding:30px;text-align:center;color:#a3939a;font-size:13px">카테고리가 없습니다.</div>';

		el.style.display =
			'flex';

		return;

	}


	var cur =
		majors[0];


	function render(main) {

		var left =
			majors
				.map(
					function(m) {

						return '<div data-cat="' +
							tradyEscape(m) +
							'" class="cm-major" style="display:flex;align-items:center;padding:11px 14px;border-radius:10px;font-size:14.5px;cursor:pointer;' +

							(
								m === main
									?
									'background:#f6eef1;color:#2a2122;font-weight:700'
									:
									'color:#5a4d50'
							) +

							'">' +

							tradyEscape(m) +

							'</div>';

					}
				)
				.join('');


		var subs =
			(
				C[main] ||
				[]
			)
				.map(
					function(sub) {

						return '<a href="item-list.html?cat=' +

							encodeURIComponent(
								main
							) +

							'&sub=' +

							encodeURIComponent(
								sub
							) +

							'" style="padding:11px 14px;border-radius:10px;font-size:14.5px;color:#4a4244">' +

							tradyEscape(sub) +

							'</a>';

					}
				)
				.join('');


		return '<div style="width:228px;max-height:540px;overflow-y:auto;padding:10px;border-right:1px solid #f4eef0">' +

			left +

			'</div>' +

			'<div style="width:248px;max-height:540px;overflow-y:auto;padding:16px 12px;display:flex;flex-direction:column">' +

			subs +

			'</div>';

	}


	function renderMenu(main) {

		el.innerHTML =
			render(main);

	}


	renderMenu(cur);


	el.onmouseover =
		function(e) {

			var target =
				e.target.closest(
					'.cm-major'
				);


			if (!target) {
				return;
			}


			var main =
				target.getAttribute(
					'data-cat'
				);


			if (!main) {
				return;
			}


			renderMenu(main);

		};

}


/* =========================================================
   안읽음 배지
   ========================================================= */

function tradyUpdateBadges() {

	function setBadge(
		el,
		n,
		dot
	) {

		if (!el) {
			return;
		}


		if (n > 0) {

			if (dot) {

				el.textContent =
					'';

			} else {

				el.textContent =
					n > 99
						? '99+'
						: String(n);

			}


			el.classList.remove(
				'hidden'
			);

		} else {

			el.textContent =
				'';

			el.classList.add(
				'hidden'
			);

		}

	}


	var seenAt =
		tradyNotifSeenAt();


	var notifUnread =
		(
			window.tradyNotifs ||
			[]
		)
			.filter(
				function(n) {

					var t =
						new Date(
							n.createdAt
						).getTime();


					return (
						!isNaN(t) &&
						t > seenAt
					);

				}
			)
			.length;


	var chatUnread = 0;


	try {

		chatUnread =
			parseInt(
				localStorage.getItem(
					'trady_chat_unread'
				) || '0',
				10
			) || 0;

	} catch (e) { }


	setBadge(
		document.getElementById(
			'notifDot'
		),
		notifUnread,
		true
	);


	setBadge(
		document.getElementById(
			'chatBadge'
		),
		chatUnread,
		false
	);

}


/* 알림 조회 */
function tradyLoadNotifs() {

	return fetch(
		'/api/notifications',
		{
			method: 'GET',
			headers: {
				'Accept':
					'application/json'
			}
		}
	)

		.then(function(r) {

			if (!r.ok) {

				throw new Error(
					'알림 조회 실패'
				);

			}

			return r.json();

		})

		.then(function(list) {

			window.tradyNotifs =
				Array.isArray(list)
					? list
					: [];


			tradyUpdateBadges();

			return window.tradyNotifs;

		})

		.catch(function(error) {

			console.error(
				'알림 로드 오류:',
				error
			);

			tradyUpdateBadges();

			return [];

		});

}


/* 채팅 안읽음 조회 */
function tradyLoadChatUnread() {

	return fetch(
		'/api/chat/unread',
		{
			method: 'GET',
			headers: {
				'Accept':
					'application/json'
			}
		}
	)

		.then(function(r) {

			if (!r.ok) {

				throw new Error(
					'채팅 안읽음 조회 실패'
				);

			}

			return r.json();

		})

		.then(function(d) {

			var count =
				(
					d &&
					d.count
				) || 0;


			try {

				localStorage.setItem(
					'trady_chat_unread',
					String(count)
				);

			} catch (e) { }


			tradyUpdateBadges();


			return count;

		})

		.catch(function(error) {

			console.error(
				'채팅 안읽음 로드 오류:',
				error
			);

			tradyUpdateBadges();

			return 0;

		});

}


/* =========================================================
   헤더 초기화
   ========================================================= */

/* 헤더 높이를 CSS 변수(--hd-h)로 알려 줌: 사이드바가 sticky 헤더 바로 아래에 고정되도록 (common.css .sidebar) */
(function () {
	function setHeaderHeight() {
		var hd = document.querySelector('.hd');
		if (hd) document.documentElement.style.setProperty('--hd-h', hd.offsetHeight + 'px');
	}
	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setHeaderHeight);
	else setHeaderHeight();
	window.addEventListener('resize', setHeaderHeight);
})();

function tradyInitHeader(active) {

	/* 헤더 */
	var h =
		document.getElementById(
			'site-header'
		);


	if (
		h &&
		typeof tradyHeaderHTML ===
		'function'
	) {

		h.innerHTML =
			tradyHeaderHTML(
				active
			);

	}


	/* 푸터 */
	var f =
		document.getElementById(
			'site-footer'
		);


	if (
		f &&
		typeof tradyFooterHTML ===
		'function'
	) {

		f.innerHTML =
			tradyFooterHTML();

	}


	/* 현재 지역 표시 */
	var savedRegion =
		tradyGetRegion();


	var regionLabel =
		document.getElementById(
			'regionLabel'
		);


	if (regionLabel) {

		regionLabel.textContent =
			savedRegion;

	}


	/* URL region 호환 */
	var rParam =
		new URLSearchParams(
			location.search
		)
			.get('region');


	if (rParam) {

		try {

			var decoded =
				decodeURIComponent(
					rParam
				);


			if (decoded) {

				tradySetRegion(
					decoded
				);

			}

		} catch (e) { }

	}


	/* 서버 로그인 사용자 정보 반영 */
	try {

		var uEl =
			document.querySelector(
				'.hd-user .uname'
			);


		if (uEl) {

			var nm =
				uEl.textContent
					.replace(
						/님\s*$/,
						''
					)
					.trim();


			if (nm) {

				window.TRADY_DATA.user.name =
					nm;

			}

		}


		var menu =
			document.getElementById(
				'userMenu'
			);


		if (menu) {

			var nameEl =
				menu.querySelector(
					'.user-menu-name'
				);


			if (
				nameEl &&
				nameEl.textContent.trim()
			) {

				window.TRADY_DATA.user.nickname =
					nameEl.textContent.trim();

			}


			var emailEl =
				menu.querySelector(
					'.user-menu-email'
				);


			if (
				emailEl &&
				emailEl.textContent.trim()
			) {

				window.TRADY_DATA.user.email =
					emailEl.textContent.trim();

			}

		}

	} catch (e) {

		console.error(
			'사용자 정보 반영 오류:',
			e
		);

	}


	/* 배지 */
	tradyUpdateBadges();

	tradyLoadNotifs();

	tradyLoadChatUnread();


	/* 중복 타이머 방지 */
	if (
		!window.__tradyBadgeTimer
	) {

		window.__tradyBadgeTimer =
			setInterval(
				function() {

					/* 다른 탭을 보고 있을 때는 서버에 묻지 않음 */
					if (document.hidden) return;

					tradyLoadNotifs();

					tradyLoadChatUnread();

				},
				20000
			);


		/* 탭으로 돌아오면 바로 한 번 갱신 */
		document.addEventListener(
			'visibilitychange',
			function() {

				if (document.hidden) return;

				tradyLoadNotifs();

				tradyLoadChatUnread();

			}
		);

	}


	/* 메뉴 토글 */
	function toggle(id) {

		var menus = [
			'notifMenu',
			'userMenu',
			'regionMenu'
		];


		menus.forEach(
			function(m) {

				if (m === id) {
					return;
				}


				var other =
					document.getElementById(
						m
					);


				if (other) {

					other.classList.add(
						'hidden'
					);

					if (
						m ===
						'regionMenu'
					) {

						other.style.display =
							'none';

					}

				}

			}
		);


		var el =
			document.getElementById(
				id
			);


		if (!el) {
			return;
		}


		var willOpen =
			el.classList.contains(
				'hidden'
			);


		el.classList.toggle(
			'hidden'
		);


		if (
			id ===
			'regionMenu'
		) {

			el.style.display =
				willOpen
					? 'flex'
					: 'none';

		}

	}


	/* 알림 */
	var bell =
		document.getElementById(
			'bellBtn'
		);


	if (bell) {

		bell.onclick =
			function(e) {

				e.stopPropagation();


				var el =
					document.getElementById(
						'notifMenu'
					);


				if (!el) {
					return;
				}


				el.innerHTML =
					buildNotifMenu();


				toggle(
					'notifMenu'
				);


				try {

					localStorage.setItem(
						'trady_notif_seen',
						String(
							Date.now()
						)
					);

				} catch (err) { }


				tradyUpdateBadges();

			};

	}


	/* 사용자 메뉴 */
	var ub =
		document.getElementById(
			'userBtn'
		);


	if (ub) {

		ub.onclick =
			function(e) {

				e.stopPropagation();


				toggle(
					'userMenu'
				);

			};

	}


	/* 지역 메뉴 */
	var rb =
		document.getElementById(
			'regionBtn'
		);


	if (rb) {

		rb.onclick =
			function(e) {

				e.stopPropagation();


				var el =
					document.getElementById(
						'regionMenu'
					);


				if (!el) {
					return;
				}


				if (
					!el.innerHTML
				) {

					buildRegionMenu();

				}


				toggle(
					'regionMenu'
				);

			};

	}


	/* 카테고리 */
	var cb =
		document.getElementById(
			'catBtn'
		);
	/* 마우스를 올릴 수 있는 화면(PC)인지: 휴대폰 · 태블릿은 마우스 올리기 대신 눌러서 연다 */
	var canHover =
		function() {
			return window.matchMedia('(hover: hover)').matches;
		};


	var catWrap =
		cb
			? cb.parentElement
			: null;


	if (catWrap) {

		catWrap.addEventListener(
			'mouseenter',
			function() {
				if (!canHover()) {
					return;
				}

				var el =
					document.getElementById(
						'catMenu'
					);


				if (!el) {
					return;
				}


				if (
					!el.innerHTML
				) {

					buildCatMenu();

				}


				el.classList.remove(
					'hidden'
				);

				el.style.display =
					'flex';

			}
		);


		catWrap.addEventListener(
			'mouseleave',
			function() {
				if (!canHover()) {
					return;
				}

				var el =
					document.getElementById(
						'catMenu'
					);


				if (!el) {
					return;
				}


				el.classList.add(
					'hidden'
				);

				el.style.display =
					'none';

			}
		);

	}
	/* 휴대폰 · 태블릿: 카테고리 버튼을 누르면 열고, 다시 누르거나 바깥을 누르면 닫는다 */
	if (cb) {
		cb.addEventListener('click', function(e) {
			if (canHover()) {
				return;
			}
			e.stopPropagation();
			var el = document.getElementById('catMenu');
			if (!el) {
				return;
			}
			if (!el.innerHTML) {
				buildCatMenu();
			}
			['notifMenu', 'userMenu', 'regionMenu'].forEach(function(m) {
				var other = document.getElementById(m);
				if (other) {
					other.classList.add('hidden');
					if (m === 'regionMenu') {
						other.style.display = 'none';
					}
				}
			});
			var willOpen = el.classList.contains('hidden') || el.style.display === 'none';
			el.classList.toggle('hidden', !willOpen);
			el.style.display = willOpen ? 'flex' : 'none';
		});
		document.addEventListener('click', function(e) {
			if (canHover()) {
				return;
			}
			var el = document.getElementById('catMenu');
			if (!el || el.contains(e.target) || cb.contains(e.target)) {
				return;
			}
			el.classList.add('hidden');
			el.style.display = 'none';
		});
	}


	/* 바깥 클릭 */
	if (
		!window.__tradyOutsideClickBound
	) {

		document.addEventListener(
			'click',
			function() {

				[
					'notifMenu',
					'userMenu',
					'regionMenu'
				]
					.forEach(
						function(m) {

							var el =
								document.getElementById(
									m
								);


							if (!el) {
								return;
							}


							el.classList.add(
								'hidden'
							);


							if (
								m ===
								'regionMenu'
							) {

								el.style.display =
									'none';

							}

						}
					);

			}
		);


		window.__tradyOutsideClickBound =
			true;

	}

}


/* =========================================================
   상품 카드 HTML 헬퍼
   ========================================================= */

function tradyItemCard(
	p,
	opts
) {

	p =
		p ||
		{};


	opts =
		opts ||
		{};


	var T =
		window.TRADY;


	var liked =
		opts.liked
			? ' on'
			: '';


	var login =
		window.TRADY_LOGIN ||
		{};


	var isMine =
		p.sellerNum != null &&
		login.userNum != null &&
		String(
			login.userNum
		) ===
		String(
			p.sellerNum
		);


	var heartBtn =
		isMine
			?
			''
			:
			'<button class="like-btn' +
			liked +
			'" data-like="' +
			tradyEscape(p.id) +
			'" onclick="return tradyToggleLike(event,' +
			Number(p.id) +
			',' +
			(
				p.sellerNum != null
					? Number(p.sellerNum)
					: 'null'
			) +
			')">♥</button>';


	return '<a class="card" href="item-detail.html?id=' +

		encodeURIComponent(
			p.id
		) +

		'">' +

		'<div class="card-thumb ' +
		tradyEscape(p.th || '') +
		'">' +

		'<span class="emoji">' +

		tradyEscape(
			p.icon || ''
		) +

		'</span>' +


		(
			p.badge
				?
				'<span class="badge" style="background:' +
				badgeColor(
					p.badge
				) +
				'">' +

				tradyEscape(
					p.badge
				) +

				'</span>'
				:
				''
		) +


		heartBtn +


		'</div>' +


		'<div class="card-body">' +


		'<div class="card-sub" style="display:inline-block;font-size:11px;font-weight:700;color:#8E2042;background:#FBE8ED;padding:2px 8px;border-radius:6px;margin-bottom:7px">' +

		tradyEscape(
			p.sub || ''
		) +

		'</div>' +


		'<div class="card-title">' +

		tradyEscape(
			p.title || ''
		) +

		'</div>' +


		'<div class="card-price">' +

		T.won(
			p.price
		) +

		'</div>' +


		'<div class="card-meta">' +

		'<span>' +

		tradyEscape(
			p.loc || ''
		) +

		' · ' +

		tradyEscape(
			p.time || ''
		) +

		'</span>' +


		'<span class="cm-stat">' +

		'조회 ' +

		Number(
			p.views || 0
		).toLocaleString() +

		'</span>' +


		'<span class="cm-stat">' +

		'♥ ' +

		Number(
			p.likes || 0
		).toLocaleString() +

		'</span>' +


		'</div>' +

		'</div>' +

		'</a>';

}


/* =========================================================
   뱃지 색상
   ========================================================= */

function badgeColor(b) {

	return ({

		BEST:
			'#D62F54',

		HOT:
			'#E8722B',

		NEW:
			'#1F9D6B',

		'인기':
			'#8E2042'

	})[b] ||
		'#D62F54';

}


/* =========================================================
   찜 토글
   ========================================================= */

window.tradyLikes =
	window.tradyLikes ||
	{};


function tradyToggleLike(
	e,
	id,
	sellerNum
) {

	if (e) {

		e.preventDefault();

		e.stopPropagation();

	}


	var login =
		window.TRADY_LOGIN ||
		{};


	/* 내 상품 찜 방지 */
	if (
		sellerNum != null &&
		login.userNum != null &&
		String(
			sellerNum
		) ===
		String(
			login.userNum
		)
	) {

		tradyToast(
			'내 판매글은 찜할 수 없어요.'
		);

		return false;

	}


	fetch(
		'/api/items/' +
		encodeURIComponent(id) +
		'/wish',
		{
			method: 'POST',
			headers: {
				'Accept':
					'application/json'
			}
		}
	)

		.then(function(r) {

			if (!r.ok) {

				throw new Error(
					'찜 처리 실패'
				);

			}

			return r.json();

		})

		.then(function(liked) {

			/* 서버가 {liked:true} 형태로 내려오는 경우 */
			if (
				liked &&
				typeof liked ===
				'object' &&
				'liked' in liked
			) {

				liked =
					!!liked.liked;

			} else {

				liked =
					!!liked;

			}


			window.tradyLikes[id] =
				liked;


			document
				.querySelectorAll(
					'[data-like="' +
					id +
					'"]'
				)
				.forEach(
					function(b) {

						b.classList.toggle(
							'on',
							liked
						);

					}
				);

		})

		.catch(function(error) {

			console.error(
				'찜 처리 오류:',
				error
			);


			tradyToast(
				'찜 처리 중 오류가 발생했습니다.'
			);

		});


	return false;

}


/* =========================================================
   신고하기
   ========================================================= */

window.TRADY_REPORT_REASONS = {

	ITEMS: [
		'판매 금지 품목',
		'허위 매물 / 사기 의심',
		'전문 판매업자',
		'다른 카테고리에 등록',
		'욕설 / 비방',
		'기타'
	],

	USERS: [
		'사기 의심',
		'욕설 / 비방',
		'부적절한 프로필',
		'거래 후 연락 두절',
		'광고 / 스팸',
		'기타'
	],

	REVIEW: [
		'욕설 / 비방',
		'허위 후기',
		'광고 / 스팸',
		'개인정보 노출',
		'기타'
	],

	BOARD: [
		'욕설 / 비방',
		'허위 사실 / 사기',
		'광고 / 스팸',
		'음란물 / 불법정보',
		'기타'
	]

};


var TRADY_REPORT_LABEL = {

	ITEMS:
		'판매글',

	USERS:
		'사용자',

	REVIEW:
		'후기',

	BOARD:
		'게시글'

};


/* 신고 */
function tradyReport(
	type,
	targetNum,
	targetName
) {

	var reasons =
		window.TRADY_REPORT_REASONS[
		type
		] ||
		window.TRADY_REPORT_REASONS.ITEMS;


	var typeLabel =
		TRADY_REPORT_LABEL[
		type
		] ||
		'대상';


	var general =
		type === 'GENERAL';


	var old =
		document.getElementById(
			'reportModal'
		);


	if (old) {
		old.remove();
	}


	var typeSelectHtml =
		general

			?

			(
				'<div class="rpt-label">신고 유형</div>' +

				'<select id="rptType" class="rpt-textarea" style="resize:none;margin-bottom:16px">' +

				'<option value="ITEMS">판매글 신고</option>' +

				'<option value="USERS">사용자 신고</option>' +

				'<option value="REVIEW">후기 신고</option>' +

				'<option value="BOARD">게시글 신고</option>' +

				'</select>' +

				'<div class="rpt-label">신고 대상 (닉네임 / 상품명 등)</div>' +

				'<input id="rptTarget" class="rpt-textarea" maxlength="20" style="resize:none;margin-bottom:16px" placeholder="예: 홍길동 / 아이폰 14 Pro">'

			)

			:

			'';


	if (general) {

		reasons =
			window.TRADY_REPORT_REASONS.USERS;

	}


	var wrap =
		document.createElement(
			'div'
		);


	wrap.id =
		'reportModal';


	wrap.className =
		'rpt-overlay';


	wrap.innerHTML =

		'<div class="rpt-modal">' +

		'<div class="rpt-head">' +

		'<div>' +

		'<div class="rpt-kicker">🚨 신고하기</div>' +

		'<div class="rpt-title">' +

		(
			general
				?
				'신고 접수'
				:
				(
					tradyEscape(
						typeLabel
					) +
					' 신고 · <b>' +
					tradyEscape(
						targetName || ''
					) +
					'</b>'
				)
		) +

		'</div>' +

		'</div>' +

		'<button class="rpt-x" id="rptClose" aria-label="닫기">&times;</button>' +

		'</div>' +

		'<div class="rpt-body">' +

		typeSelectHtml +

		'<div class="rpt-label">신고 사유를 선택해 주세요</div>' +

		'<div class="rpt-reasons" id="rptReasons">' +

		reasons
			.map(
				function(r, i) {

					return '<label class="rpt-reason">' +

						'<input type="radio" name="rptReason" value="' +
						tradyEscape(r) +
						'"' +

						(
							i === 0
								? ' checked'
								: ''
						) +

						'>' +

						'<span>' +

						tradyEscape(r) +

						'</span>' +

						'</label>';

				}
			)
			.join('') +

		'</div>' +

		'<div class="rpt-label" style="margin-top:18px">' +

		'상세 내용 ' +

		'<span style="color:#b0a6a8;font-weight:500">(선택)</span>' +

		'</div>' +

		'<textarea id="rptDetail" class="rpt-textarea" rows="4" maxlength="300" placeholder="신고 사유를 자세히 적어주시면 처리에 도움이 됩니다."></textarea>' +

		'<div class="rpt-hint">허위 신고 시 이용이 제한될 수 있어요. 접수된 신고는 관리자가 확인 후 조치합니다.</div>' +

		'</div>' +

		'<div class="rpt-foot">' +

		'<button class="btn btn-ghost" id="rptCancel" style="padding:12px 22px">취소</button>' +

		'<button class="btn btn-primary" id="rptSubmit" style="padding:12px 26px">신고 접수</button>' +

		'</div>' +

		'</div>';


	document.body.appendChild(
		wrap
	);


	if (general) {

		var sel =
			document.getElementById(
				'rptType'
			);


		sel.onchange =
			function() {

				var rs =
					window.TRADY_REPORT_REASONS[
					sel.value
					] ||
					window.TRADY_REPORT_REASONS.USERS;


				document.getElementById(
					'rptReasons'
				).innerHTML =

					rs
						.map(
							function(r, i) {

								return '<label class="rpt-reason">' +

									'<input type="radio" name="rptReason" value="' +
									tradyEscape(r) +
									'"' +

									(
										i === 0
											? ' checked'
											: ''
									) +

									'>' +

									'<span>' +

									tradyEscape(r) +

									'</span>' +

									'</label>';

							}
						)
						.join('');

			};

	}


	function close() {

		wrap.remove();

	}


	wrap.onclick =
		function(e) {

			if (
				e.target ===
				wrap
			) {

				close();

			}

		};


	document.getElementById(
		'rptClose'
	).onclick =
		close;


	document.getElementById(
		'rptCancel'
	).onclick =
		close;


	document.getElementById(
		'rptSubmit'
	).onclick =
		function() {

			var reason =
				(
					document.querySelector(
						'input[name="rptReason"]:checked'
					) ||
					{}
				).value ||
				reasons[0];


			var detail =
				document.getElementById(
					'rptDetail'
				)
					.value
					.trim();


			var t =
				type;


			var tName =
				targetName;


			if (general) {

				t =
					document.getElementById(
						'rptType'
					).value;


				tName =
					document.getElementById(
						'rptTarget'
					)
						.value
						.trim();


				if (!tName) {

					tradyToast(
						'신고 대상을 입력해 주세요.'
					);

					return;

				}

			}


			var payload = {

				targetType:
					t,

				targetNum:
					targetNum != null
						?
						Number(
							targetNum
						)
						:
						null,

				targetName:
					tName,

				reasonCode:
					reason,

				detail:
					detail

			};


			var submitBtn =
				document.getElementById(
					'rptSubmit'
				);


			if (submitBtn) {

				submitBtn.disabled =
					true;

			}


			fetch(
				'/api/reports',
				{

					method:
						'POST',

					headers: {

						'Content-Type':
							'application/json',

						'Accept':
							'application/json'

					},

					body:
						JSON.stringify(
							payload
						)

				}
			)

				.then(
					function(r) {

						return r
							.json()
							.catch(
								function() {

									return {
										ok:
											r.ok
									};

								}
							);

					}
				)

				.then(
					function(res) {

						close();


						if (
							res &&
							res.ok === false
						) {

							tradyToast(
								res.msg ||
								'신고 접수에 실패했습니다.'
							);

						} else {

							tradyToast(
								'신고가 접수되었습니다. 검토 후 조치할게요.'
							);

						}

					}
				)

				.catch(
					function(error) {

						console.error(
							'신고 접수 오류:',
							error
						);


						close();


						tradyToast(
							'신고 접수 중 오류가 발생했습니다.'
						);

					}
				);

		};

}


/* =========================================================
   간단 토스트
   ========================================================= */

/* AI 추천 카드 HTML (상품 상세 · 마이페이지 공통)
   lines: [{ type: 'warn' | 'good' | 'info' | 'price' | 'tip' | 'count', text }] — 문장은 서버(RecommendService)가 만들어 줌 */
function tradyAiCard(lines, sub) {
	var ICON = { warn: '⚠️', good: '✅', info: 'ℹ️', price: '💰', tip: '💡', count: '📦' };
	return '<div class="ai-card"><div class="ai-head"><span class="ai-tag">✨ AI 추천</span>' +
		(sub ? '<span class="ai-sub">' + tradyEscape(sub) + '</span>' : '') + '</div>' +
		(lines || []).map(function(l) {
			var type = ICON[l.type] ? l.type : 'info';
			return '<div class="ai-line ' + type + '"><span class="ic">' + ICON[type] + '</span><span>' + tradyEscape(l.text) + '</span></div>';
		}).join('') + '</div>';
}


function tradyToast(msg) {

	var t =
		document.createElement(
			'div'
		);


	t.className =
		'rpt-toast';


	t.textContent =
		msg;


	document.body.appendChild(
		t
	);


	requestAnimationFrame(
		function() {

			t.classList.add(
				'show'
			);

		}
	);


	setTimeout(
		function() {

			t.classList.remove(
				'show'
			);


			setTimeout(
				function() {

					if (t.parentNode) {

						t.remove();

					}

				},
				300
			);

		},
		2400
	);

}