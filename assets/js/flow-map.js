/* 강의 분야 맵. 메인 페이지와 모든 강의 소개 페이지가 이 파일 하나를 함께 불러온다. 맵을 바꿀 때는 이 파일만 고친다.
   1. MAP: 맵의 선, 아이콘, 이름(data-card는 카드의 이름, data-in이 있으면 그 과정의 말풍선에 들어가는 작은 과정, data-part는 맵에도 보이는 갈래)   2. CARDS: 뜨는 카드의 글   3. LINES: 휴대폰에서 한 줄로 보여 주는 순서   4. CSS   5. 그리는 코드
   소개 페이지는 주소(/s002/ 같은)로 자기 과정을 찾는다. 맵에 없는 과정의 페이지에는 아무것도 그리지 않는다. */
(function(){
/* 1. 맵 */
var MAP=`<div class="fm" style="height:652px"><svg aria-hidden="true" width="1024" height="652" viewBox="0 0 1024 652">
  <g class="c-n"><path class="l" stroke-width="2.5" d="M401.5 408L401.5 502L442 502"/><path class="t" d="M449 502L441 507L441 497Z"/></g>
  <g class="c-n"><path class="l" stroke-width="2.5" d="M503 502L591 502"/><path class="t" d="M598 502L590 507L590 497Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M61 129L138.2 129"/><path class="t" d="M146 129L137.2 135.2L137.2 122.8Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M224 204L252.5 204L252.5 129L287.2 129"/><path class="t" d="M295 129L286.2 135.2L286.2 122.8Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M359 129L436.2 129"/><path class="t" d="M444 129L435.2 135.2L435.2 122.8Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M508 129L585.2 129"/><path class="t" d="M593 129L584.2 135.2L584.2 122.8Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M657 129L734.2 129"/><path class="t" d="M742 129L733.2 135.2L733.2 122.8Z"/></g>
  <g class="c-n"><path class="l" stroke-width="2.5" d="M401.5 129L401.5 410Q401.5 410 401.5 410L442 410"/><path class="t" d="M449 410L441 415L441 405Z"/></g>
  <g class="c-n"><path class="l" stroke-width="2.5" d="M401.5 226L442 226"/><path class="t" d="M449 226L441 231L441 221Z"/></g>
  <g class="c-n"><path class="l" stroke-width="2.5" d="M401.5 318L442 318"/><path class="t" d="M449 318L441 323L441 313Z"/></g>
  <g class="c-n"><path class="l" stroke-width="2.5" d="M503 226L591 226"/><path class="t" d="M598 226L590 231L590 221Z"/></g>
  <g class="c-n"><path class="l" stroke-width="2.5" d="M503 318L591 318"/><path class="t" d="M598 318L590 323L590 313Z"/></g>
  <g class="c-n"><path class="l" stroke-width="2.5" d="M652 226L740 226"/><path class="t" d="M747 226L739 231L739 221Z"/></g>
  <g class="c-n"><path class="l" stroke-width="2.5" d="M503 410L591 410"/><path class="t" d="M598 410L590 415L590 405Z"/></g>
  <g class="c-n dash"><path class="l" stroke-width="2.5" d="M848.5 322L848.5 502L889 502"/><path class="t" d="M896 502L888 507L888 497Z"/></g>
  <g class="c-n dash"><path class="l" stroke-width="2.5" d="M774 277L774 410L889 410"/><path class="t" d="M896 410L888 415L888 405Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M359 129L436.2 129"/><path class="t" d="M444 129L435.2 135.2L435.2 122.8Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M806 129L883.2 129"/><path class="t" d="M891 129L882.2 135.2L882.2 122.8Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M848.5 129L848.5 318Q848.5 318 848.5 318L888.2 318"/><path class="t" d="M896 318L887.2 324.2L887.2 311.8Z"/></g>
  <g class="c-a"><path class="l" stroke-width="5" d="M848.5 226L888.2 226"/><path class="t" d="M896 226L887.2 232.2L887.2 219.8Z"/></g>
  <g class="c-n dash"><path class="l" stroke-width="2.5" d="M550.5 131.5L550.5 594L591 594"/><path class="t" d="M598 594L590 599L590 589Z"/></g>
</svg>
<svg class="own" aria-hidden="true" width="1024" height="652" viewBox="0 0 1024 652"><path class="o-c" d="M119 -2H237Q246 -2 246 7V63Q246 72 237 72H119Q110 72 110 63V7Q110 -2 119 -2Z"/><path class="b-c" d="M110 58V63Q110 72 119 72H237Q246 72 246 63V58M178 72V99"/><path class="o-c" d="M273 -2H381Q390 -2 390 7V63Q390 72 381 72H273Q264 72 264 63V7Q264 -2 273 -2Z"/><path class="b-c" d="M264 58V63Q264 72 273 72H381Q390 72 390 63V58M327 72V99"/><path class="o-p" d="M584 -2H666Q675 -2 675 7V63Q675 72 666 72H584Q575 72 575 63V7Q575 -2 584 -2Z"/><path class="b-p" d="M575 58V63Q575 72 584 72H666Q675 72 675 63V58M625 72V99"/><path class="o-p" d="M733 -2H815Q824 -2 824 7V63Q824 72 815 72H733Q724 72 724 63V7Q724 -2 733 -2Z"/><path class="b-p" d="M724 58V63Q724 72 733 72H815Q824 72 824 63V58M774 72V99"/><path class="o-c" d="M880 -2H966Q975 -2 975 7V63Q975 72 966 72H880Q871 72 871 63V7Q871 -2 880 -2Z"/><path class="b-c" d="M871 58V63Q871 72 880 72H966Q975 72 975 63V58M923 72V99"/></svg><ul>
  <li class="fm-n m-b" style="left:2px;top:102px;--z:54px;font-size:15px"><a href="/s001/"><svg class="seal" viewBox="0 0 50 32" width="50" height="32" role="img" aria-label="여기서 시작"><path class="g l" d="M5.4 4.5C17 3.5 33 4 45 3.3C45.9 11 45.5 20 46 27.4C33 28.2 17 27.6 4.5 28.4C4 20.5 4.7 12 5.4 4.5Z"/><text x="17.6" y="21.4" transform="rotate(-2 17.6 16)">시</text><text x="32.8" y="21.4" transform="rotate(1.5 32.8 16)">작</text></svg><img class="img-main" src="/assets/img/topics/course-book.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-book.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/ai-native/book.svg" alt="" loading="lazy"><b style="font-weight:inherit">AI Native</b></a></li>
  <li class="fm-n m-b" style="left:151px;top:102px;--z:54px;font-size:15px"><a href="/s002/"><img class="img-main" src="/assets/img/topics/course-claude.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-claude.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/claude-basics/claude.svg" alt="" loading="lazy"><b style="font-weight:inherit">클로드 입문</b></a></li>
  <li class="fm-n m-b" style="left:300px;top:102px;--z:54px;font-size:15px"><a href="/s11/"><img class="img-main" src="/assets/img/topics/course-claude-code.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-claude-code.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/claude-developer/claude-code.svg" alt="" loading="lazy"><b style="font-weight:inherit">클로드 실전</b></a></li>
  <li class="fm-n m-b" style="left:449px;top:102px;--z:54px;font-size:15px"><a href="/s003/"><img class="img-main" src="/assets/img/topics/course-python.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-python.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/python-basics/python.svg" alt="" loading="lazy"><b style="font-weight:inherit">파이썬 입문</b></a></li>
  <li class="fm-n m-b" style="left:598px;top:102px;--z:54px;font-size:15px"><a href="/s09/"><img class="img-main" src="/assets/img/topics/course-code.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-code.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/python-developer/code.svg" alt="" loading="lazy"><b style="font-weight:inherit">파이썬 실전</b></a></li>
  <li class="fm-n m-b" style="left:747px;top:102px;--z:54px;font-size:15px"><a href="/s10/"><img class="img-main" src="/assets/img/topics/course-wrench.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-wrench.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/python-engineer/wrench.svg" alt="" loading="lazy"><b style="font-weight:inherit">파이썬 심화</b></a></li>
  <li data-in="클로드 입문" data-part data-name="개발 업무" data-with="클로드 입문" data-card="개발 업무" class="fm-n m-r part" style="left:130px;top:191px;--z:26px;font-size:13px"><a href="/s002/#unit-ch-030-e"><img class="img-main" src="/assets/img/topics/course-code.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-code.svg" alt="" loading="lazy"><img class="img-claude" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect x='40' y='40' width='432' height='432' rx='96' fill='%23D97757'/%3E%3Cg fill='none' stroke='%23FAF9F5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cg stroke-width='44' transform='translate(256 256) scale(.86) translate(-256 -256)'%3E%3Cpath d='M184 164L104 256L184 348M328 164L408 256L328 348'/%3E%3Cpath stroke-width='40' d='M284 146L228 366'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><b style="font-weight:inherit">개발 업무</b></a></li>
  <li data-in="클로드 입문" data-part data-name="문서 업무" data-count="비공개" class="fm-n m-r part soon" style="left:130px;top:223px;--z:26px;font-size:13px"><span><img class="img-main" src="/assets/img/topics/doc.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/doc.svg" alt="" loading="lazy"><img class="img-claude" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect x='40' y='40' width='432' height='432' rx='96' fill='%23D97757'/%3E%3Cg fill='none' stroke='%23FAF9F5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath stroke-width='30' d='M190 137H290L350 197V357Q350 375 332 375H190Q172 375 172 357V155Q172 137 190 137ZM290 137V197H350M212 262H310M212 310H284'/%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><b style="font-weight:inherit">문서 업무</b></span></li>
  <li data-in="클로드 입문" data-part data-name="디자인 업무" data-count="비공개" class="fm-n m-r part soon" style="left:130px;top:255px;--z:26px;font-size:13px"><span><img class="img-main" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='512' y2='0' gradientUnits='userSpaceOnUse'%3E%3Cstop offset='0' stop-color='%237bdcff'/%3E%3Cstop offset='1' stop-color='%23ef7bfc'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill='none' stroke-linecap='round' stroke-linejoin='round' stroke='url(%23g)'%3E%3Cpath stroke-width='41' d='M224 29.074C243.802 17.641 268.198 17.641 288 29.074L436.5 114.811C456.302 126.244 468.5 147.372 468.5 170.237V341.763C468.5 364.628 456.302 385.756 436.5 397.189L288 482.926C268.198 494.359 243.802 494.359 224 482.926L75.5 397.189C55.698 385.756 43.5 364.628 43.5 341.763V170.237C43.5 147.372 55.698 126.244 75.5 114.811Z'/%3E%3Cg stroke-width='40' transform='translate(256 256) scale(.88) translate(-256 -256)'%3E%3Cpath d='M138 374L156 294L312 138Q330 120 348 138L374 164Q392 182 374 200L218 356ZM280 170L342 232'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><img class="img-ink" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cg fill='none' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath stroke='%2322201c' stroke-width='30' d='M224 29.074C243.802 17.641 268.198 17.641 288 29.074L436.5 114.811C456.302 126.244 468.5 147.372 468.5 170.237V341.763C468.5 364.628 456.302 385.756 436.5 397.189L288 482.926C268.198 494.359 243.802 494.359 224 482.926L75.5 397.189C55.698 385.756 43.5 364.628 43.5 341.763V170.237C43.5 147.372 55.698 126.244 75.5 114.811Z'/%3E%3Cg stroke='%230f6e5f'%3E%3Cg stroke-width='32' transform='translate(256 256) scale(.88) translate(-256 -256)'%3E%3Cpath d='M138 374L156 294L312 138Q330 120 348 138L374 164Q392 182 374 200L218 356ZM280 170L342 232'/%3E%3C/g%3E%3C/g%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><img class="img-claude" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect x='40' y='40' width='432' height='432' rx='96' fill='%23D97757'/%3E%3Cg fill='none' stroke-linecap='round' stroke-linejoin='round' stroke='%23FAF9F5' stroke-width='32'%3E%3Cpath d='M138 374L156 294L312 138Q330 120 348 138L374 164Q392 182 374 200L218 356ZM280 170L342 232'/%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><b style="font-weight:inherit">디자인 업무</b></span></li>
  <li data-in="클로드 입문" data-part data-name="영상 업무" data-count="비공개" class="fm-n m-r part soon" style="left:130px;top:287px;--z:26px;font-size:13px"><span><img class="img-main" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='512' y2='0' gradientUnits='userSpaceOnUse'%3E%3Cstop offset='0' stop-color='%237bdcff'/%3E%3Cstop offset='1' stop-color='%23ef7bfc'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg fill='none' stroke-linecap='round' stroke-linejoin='round' stroke='url(%23g)'%3E%3Cpath stroke-width='41' d='M224 29.074C243.802 17.641 268.198 17.641 288 29.074L436.5 114.811C456.302 126.244 468.5 147.372 468.5 170.237V341.763C468.5 364.628 456.302 385.756 436.5 397.189L288 482.926C268.198 494.359 243.802 494.359 224 482.926L75.5 397.189C55.698 385.756 43.5 364.628 43.5 341.763V170.237C43.5 147.372 55.698 126.244 75.5 114.811Z'/%3E%3Cg stroke-width='40' transform='translate(256 256) scale(.88) translate(-256 -256)'%3E%3Crect x='122' y='150' width='268' height='212' rx='34'/%3E%3Cpath d='M228 212V300L302 256Z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><img class="img-ink" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Cg fill='none' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath stroke='%2322201c' stroke-width='30' d='M224 29.074C243.802 17.641 268.198 17.641 288 29.074L436.5 114.811C456.302 126.244 468.5 147.372 468.5 170.237V341.763C468.5 364.628 456.302 385.756 436.5 397.189L288 482.926C268.198 494.359 243.802 494.359 224 482.926L75.5 397.189C55.698 385.756 43.5 364.628 43.5 341.763V170.237C43.5 147.372 55.698 126.244 75.5 114.811Z'/%3E%3Cg stroke='%230f6e5f'%3E%3Cg stroke-width='32' transform='translate(256 256) scale(.88) translate(-256 -256)'%3E%3Crect x='122' y='150' width='268' height='212' rx='34'/%3E%3Cpath d='M228 212V300L302 256Z'/%3E%3C/g%3E%3C/g%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><img class="img-claude" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect x='40' y='40' width='432' height='432' rx='96' fill='%23D97757'/%3E%3Cg fill='none' stroke-linecap='round' stroke-linejoin='round' stroke='%23FAF9F5' stroke-width='32'%3E%3Crect x='122' y='150' width='268' height='212' rx='34'/%3E%3Cpath d='M228 212V300L302 256Z'/%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><b style="font-weight:inherit">영상 업무</b></span></li>
  <li data-name="iOS 입문" data-count="비공개" class="fm-n m-b soon" style="left:454px;top:204px;--z:44px;font-size:14px"><a href="/s13/"><img class="img-main" src="/assets/img/topics/new-swift.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-swift.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-swift.svg" alt="" loading="lazy"><b style="font-weight:inherit">iOS 입문</b></a></li>
  <li data-name="iOS 실전" data-count="비공개" class="fm-n m-b soon" style="left:603px;top:204px;--z:44px;font-size:14px"><a href="/s14/"><img class="img-main" src="/assets/img/topics/course-code.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-code.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-swift-code.svg" alt="" loading="lazy"><b style="font-weight:inherit">iOS 실전</b></a></li>
  <li data-name="iOS 심화" data-count="비공개" class="fm-n m-b soon" style="left:752px;top:204px;--z:44px;font-size:14px"><a href="/s15/"><img class="img-main" src="/assets/img/topics/course-wrench.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-wrench.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-swift-wrench.svg" alt="" loading="lazy"><b style="font-weight:inherit">iOS 심화</b></a></li>
  <li class="fm-n m-b" style="left:896px;top:102px;--z:54px;font-size:15px"><a href="/s12/"><img class="img-main" src="/assets/img/topics/course-wrench.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-wrench.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/claude-engineer/wrench.svg" alt="" loading="lazy"><b style="font-weight:inherit">클로드 심화</b></a></li>
  <li class="fm-n m-b" style="left:901px;top:204px;--z:44px;font-size:14px"><a href="/s006/"><img class="img-main" src="/assets/img/topics/course-network.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-network.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/deep-learning/network.svg" alt="" loading="lazy"><b style="font-weight:inherit">딥러닝</b></a></li>
  <li data-name="Testing &amp; Security" data-count="비공개" class="fm-n m-b soon" style="left:901px;top:296px;--z:44px;font-size:14px"><a href="/s17/"><img class="img-main" src="/assets/img/topics/shield.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/shield.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/shield.svg" alt="" loading="lazy"><b style="font-weight:inherit;font-size:13.5px;letter-spacing:-.02em;line-height:17.5px;position:relative;left:2px">Testing &amp; Security</b></a></li>
  <li data-name="IoT" data-count="비공개" class="fm-n m-b soon" style="left:901px;top:388px;--z:44px;font-size:14px"><a href="/s16/"><img class="img-main" src="/assets/img/topics/new-iot.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-iot.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-iot.svg" alt="" loading="lazy"><b style="font-weight:inherit">IoT</b></a></li>
  <li data-name="클라우드" data-count="비공개" class="fm-n m-b soon" style="left:901px;top:480px;--z:44px;font-size:14px"><a href="/s18/"><img class="img-main" src="/assets/img/topics/cloud.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/cloud.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/cloud.svg" alt="" loading="lazy"><b style="font-weight:inherit">클라우드</b></a></li>
  <li data-card="C# 입문" class="fm-n m-b" style="left:454px;top:296px;--z:44px;font-size:14px"><a href="/s004/"><img class="img-main" src="/assets/img/topics/course-csharp.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-csharp.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/csharp/csharp.svg" alt="" loading="lazy"><b style="font-weight:inherit">C# 입문</b></a></li>
  <li data-card="C# 실전" data-with="C# 입문" class="fm-n m-b" style="left:603px;top:296px;--z:44px;font-size:14px"><a href="/s004/#t122"><img class="img-main" src="/assets/img/topics/course-code.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-code.svg" alt="" loading="lazy"><img class="img-claude" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect x='40' y='40' width='432' height='432' rx='96' fill='%236C47E6'/%3E%3Cg fill='none' stroke='%23FFF' stroke-width='44' stroke-linecap='round' stroke-linejoin='round' transform='translate(256 256) scale(.86) translate(-256 -256)'%3E%3Cpath d='M184 164L104 256L184 348M328 164L408 256L328 348'/%3E%3Cpath stroke-width='40' d='M284 146L228 366'/%3E%3C/g%3E%3C/svg%3E" alt="" loading="lazy"><b style="font-weight:inherit">C# 실전</b></a></li>
  <li class="fm-n m-b" style="left:454px;top:388px;--z:44px;font-size:14px"><a href="/s005/"><img class="img-main" src="/assets/img/topics/course-c.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-c.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/c/c.svg" alt="" loading="lazy"><b style="font-weight:inherit">C</b></a></li>
  <li class="fm-n m-b soon" style="left:603px;top:388px;--z:44px;font-size:14px"><a href="/s07/"><img class="img-main" src="/assets/img/topics/course-robot.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-robot.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/ros2/robot.svg" alt="" loading="lazy"><b style="font-weight:inherit">ROS2</b></a></li>
  <li class="fm-n m-r sub" style="left:5px;top:38px;--z:22px;font-size:12.5px"><a href="/s08/"><img class="img-main" src="/assets/img/topics/course-gear.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-gear.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/dev-environment/gear.svg" alt="" loading="lazy"><b style="font-weight:inherit">개발 환경</b></a></li>
  <li data-name="DB" data-count="비공개" class="fm-n m-b soon" style="left:603px;top:572px;--z:44px;font-size:14px"><span><img class="img-main" src="/assets/img/topics/database.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/database.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/database.svg" alt="" loading="lazy"><b style="font-weight:inherit">DB</b></span></li>
  <li data-in="C# 실전" data-name="WPF" data-count="20" data-sub="C# · C# WPF와 MVVM" class="fm-n m-b sub" style="left:502px;top:303px;--z:30px;font-size:13px"><a href="/s004/#t122"><img class="img-main" src="/assets/img/topics/course-window.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-window.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/csharp/window.svg" alt="" loading="lazy"><b style="font-weight:inherit">WPF</b></a></li>
  <li data-in="C# 실전" data-name="ASP.NET" data-count="비공개" class="fm-n m-b soon sub" style="left:574px;top:303px;--z:30px;font-size:13px"><a href="/s004/"><img class="img-main" src="/assets/img/topics/new-aspnet.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-aspnet.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-aspnet.svg" alt="" loading="lazy"><b style="font-weight:inherit">ASP.NET</b></a></li>
  <li data-in="클라우드" data-name="AWS" data-count="비공개" data-sub="클라우드" class="fm-n m-b soon sub" style="left:828px;top:487px;--z:30px;font-size:13px"><a href="/s18/"><img class="img-main" src="/assets/img/topics/new-aws.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-aws.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-aws.svg" alt="" loading="lazy"><b style="font-weight:inherit">AWS</b></a></li>
  <li data-in="클라우드" data-name="IAM" data-count="비공개" data-sub="클라우드" class="fm-n m-b soon sub" style="left:906px;top:487px;--z:30px;font-size:13px"><a href="/s18/"><img class="img-main" src="/assets/img/topics/new-iam.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-iam.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-iam.svg" alt="" loading="lazy"><b style="font-weight:inherit">IAM</b></a></li>
  <li data-in="클라우드" data-name="EC2" data-count="비공개" data-sub="클라우드" class="fm-n m-b soon sub" style="left:984px;top:487px;--z:30px;font-size:13px"><a href="/s18/"><img class="img-main" src="/assets/img/topics/new-ec2.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-ec2.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-ec2.svg" alt="" loading="lazy"><b style="font-weight:inherit">EC2</b></a></li>
  <li data-in="IoT" data-name="아두이노" data-count="9" data-sub="Python Engineer · 아두이노 프로젝트" class="fm-n m-b sub" style="left:828px;top:395px;--z:30px;font-size:13px"><a href="/s10/#t114"><img class="img-main" src="/assets/img/topics/course-arduino.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-arduino.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-arduino.svg" alt="" loading="lazy"><b style="font-weight:inherit">아두이노</b></a></li>
  <li data-in="IoT" data-name="ESP32" data-count="비공개" data-sub="IoT" class="fm-n m-b soon sub" style="left:906px;top:395px;--z:30px;font-size:13px"><a href="/s16/"><img class="img-main" src="/assets/img/topics/new-esp32.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-esp32.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-esp32.svg" alt="" loading="lazy"><b style="font-weight:inherit">ESP32</b></a></li>
  <li data-in="IoT" data-name="RPi" data-count="비공개" data-sub="IoT" class="fm-n m-b soon sub" style="left:984px;top:395px;--z:30px;font-size:13px"><a href="/s16/"><img class="img-main" src="/assets/img/topics/new-raspberry-pi.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-raspberry-pi.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-raspberry-pi.svg" alt="" loading="lazy"><b style="font-weight:inherit">RPi</b></a></li>
  <li data-in="딥러닝" data-name="머신 비전" data-count="16" data-sub="Deep Learning · 모델 검증과 이미지" class="fm-n m-b sub" style="left:828px;top:211px;--z:30px;font-size:13px"><a href="/s006/#t232"><img class="img-main" src="/assets/img/topics/course-camera.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-camera.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/deep-learning/camera.svg" alt="" loading="lazy"><b style="font-weight:inherit">머신 비전</b></a></li>
  <li data-in="딥러닝" data-name="LLM" data-count="12" data-sub="Deep Learning · 자연어와 생성 모델" class="fm-n m-b sub" style="left:906px;top:211px;--z:30px;font-size:13px"><a href="/s006/#t234"><img class="img-main" src="/assets/img/topics/course-chat.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-chat.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/deep-learning/chat.svg" alt="" loading="lazy"><b style="font-weight:inherit">LLM</b></a></li>
  <li data-in="클로드 심화" data-name="하네스" data-count="3" data-sub="Claude Engineer · 약속이 지켜지는 작업 폴더 (하네스)" class="fm-n m-b sub" style="left:828px;top:114px;--z:30px;font-size:13px"><a href="/s12/#unit-ch-220-b"><img class="img-main" src="/assets/img/topics/new-harness.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-harness.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-harness.svg" alt="" loading="lazy"><b style="font-weight:inherit">하네스</b></a></li>
  <li data-in="클로드 심화" data-name="그래프" data-count="4" data-sub="Claude Engineer · 여러 AI가 함께 일하기 (그래프)" class="fm-n m-b sub" style="left:906px;top:114px;--z:30px;font-size:13px"><a href="/s12/#unit-ch-220-d"><img class="img-main" src="/assets/img/topics/new-graph.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-graph.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-graph.svg" alt="" loading="lazy"><b style="font-weight:inherit">그래프</b></a></li>
  <li data-in="Testing &amp; Security" data-name="테스트" data-count="비공개" data-sub="Testing &amp; Security" class="fm-n m-b soon sub" style="left:828px;top:303px;--z:30px;font-size:13px"><a href="/s17/"><img class="img-main" src="/assets/img/topics/new-test.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-test.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-test.svg" alt="" loading="lazy"><b style="font-weight:inherit">테스트</b></a></li>
  <li data-in="Testing &amp; Security" data-name="보안" data-count="비공개" data-sub="Testing &amp; Security" class="fm-n m-b soon sub" style="left:906px;top:303px;--z:30px;font-size:13px"><a href="/s17/"><img class="img-main" src="/assets/img/topics/new-security.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-security.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-security.svg" alt="" loading="lazy"><b style="font-weight:inherit">보안</b></a></li>
  <li data-in="Testing &amp; Security" data-name="인증" data-count="비공개" data-sub="Testing &amp; Security" class="fm-n m-b soon sub" style="left:984px;top:303px;--z:30px;font-size:13px"><a href="/s17/"><img class="img-main" src="/assets/img/topics/new-cert.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-cert.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-cert.svg" alt="" loading="lazy"><b style="font-weight:inherit">인증</b></a></li>
  <li data-name="객체지향" data-count="28" data-sub="Python Developer" class="fm-n m-r sub" style="left:586px;top:10px;--z:22px;font-size:12.5px"><a href="/s09/#t112"><img class="img-main" src="/assets/img/topics/course-box.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-box.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/python-developer/box.svg" alt="" loading="lazy"><b style="font-weight:inherit">객체지향</b></a></li>
  <li data-name="UI" data-count="37" data-sub="Python Developer · UI - PySide6" class="fm-n m-r sub" style="left:586px;top:38px;--z:22px;font-size:12.5px"><a href="/s09/#t113"><img class="img-main" src="/assets/img/topics/course-window.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-window.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/python-developer/window.svg" alt="" loading="lazy"><b style="font-weight:inherit">UI</b></a></li>
  <li data-name="네트워크" data-count="30" data-sub="Python Engineer · 네트워크 프로그래밍" class="fm-n m-r sub" style="left:735px;top:10px;--z:22px;font-size:12.5px"><a href="/s10/#t116"><img class="img-main" src="/assets/img/topics/course-chat.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-chat.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/python-engineer/chat.svg" alt="" loading="lazy"><b style="font-weight:inherit">네트워크</b></a></li>
  <li data-name="서버" data-count="24" data-sub="Python Engineer · 웹서버와 배포" class="fm-n m-r sub" style="left:735px;top:38px;--z:22px;font-size:12.5px"><a href="/s10/#t118"><img class="img-main" src="/assets/img/topics/course-globe.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-globe.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/python-engineer/globe.svg" alt="" loading="lazy"><b style="font-weight:inherit">서버</b></a></li>
  <li data-name="로컬 LLM" data-count="30" data-sub="Claude Engineer · 로컬 LLM, RAG, MCP" class="fm-n m-r sub" style="left:882px;top:10px;--z:22px;font-size:12.5px"><a href="/s12/#t210"><img class="img-main" src="/assets/img/topics/new-local-llm.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-local-llm.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-local-llm-py.svg" alt="" loading="lazy"><b style="font-weight:inherit">로컬 LLM</b></a></li>
  <li data-name="RAG" data-count="3" data-sub="Claude Engineer · 문서에서 근거 찾기 (RAG)" class="fm-n m-r sub" style="left:882px;top:38px;--z:22px;font-size:12.5px"><a href="/s12/#unit-ch-210-j"><img class="img-main" src="/assets/img/topics/new-rag.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-rag.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-rag-py.svg" alt="" loading="lazy"><b style="font-weight:inherit">RAG</b></a></li>
  <li data-name="아티팩트" data-count="3" data-sub="Claude Basics · Artifacts로 함께 쓰는 결과물" class="fm-n m-r sub" style="left:121px;top:10px;--z:22px;font-size:12.5px"><a href="/s002/#unit-c020106"><img class="img-main" src="/assets/img/topics/new-artifact.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-artifact.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-artifact.svg" alt="" loading="lazy"><b style="font-weight:inherit">아티팩트</b></a></li>
  <li data-name="Claude Design" data-count="17" data-sub="Claude Basics" class="fm-n m-r sub" style="left:121px;top:38px;--z:22px;font-size:12.5px"><a href="/s002/#t040"><img class="img-main" src="/assets/img/topics/course-palette.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-palette.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/claude-basics/palette.svg" alt="" loading="lazy"><b style="font-weight:inherit">Claude Design</b></a></li>
  <li data-name="Claude Code" data-count="26" data-sub="Claude Developer" class="fm-n m-r sub" style="left:275px;top:10px;--z:22px;font-size:12.5px"><a href="/s11/#t050"><img class="img-main" src="/assets/img/topics/course-claude-code.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-claude-code.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/claude-developer/claude-code.svg" alt="" loading="lazy"><b style="font-weight:inherit">Claude Code</b></a></li>
  <li data-name="GitHub" data-count="4" data-sub="Claude Developer · GitHub에서 함께 개발하기" class="fm-n m-r sub" style="left:275px;top:38px;--z:22px;font-size:12.5px"><a href="/s11/#unit-ch-050-d"><img class="img-main" src="/assets/img/topics/github.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/github.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-github-cl.svg" alt="" loading="lazy"><b style="font-weight:inherit">GitHub</b></a></li>
  <li data-name="코틀린 입문" data-count="비공개" class="fm-n m-b soon" style="left:454px;top:480px;--z:44px;font-size:14px"><span><img class="img-main" src="/assets/img/topics/new-kotlin.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-kotlin.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-kotlin.svg" alt="" loading="lazy"><b style="font-weight:inherit">코틀린 입문</b></span></li>
  <li data-name="코틀린 실전" data-count="비공개" class="fm-n m-b soon" style="left:603px;top:480px;--z:44px;font-size:14px"><span><img class="img-main" src="/assets/img/topics/course-code.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/course-code.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-kotlin-code.svg" alt="" loading="lazy"><b style="font-weight:inherit">코틀린 실전</b></span></li>
  <li data-in="코틀린 실전" data-name="AI 글래스" data-count="비공개" data-sub="코틀린" class="fm-n m-b soon sub" style="left:574px;top:487px;--z:30px;font-size:13px"><span><img class="img-main" src="/assets/img/topics/new-ai-glasses.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-ai-glasses.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-ai-glasses.svg" alt="" loading="lazy"><b style="font-weight:inherit">AI 글래스</b></span></li>
  <li data-in="코틀린 실전" data-name="스마트워치" data-count="비공개" data-sub="코틀린" class="fm-n m-b soon sub" style="left:646px;top:487px;--z:30px;font-size:13px"><span><img class="img-main" src="/assets/img/topics/new-watch.svg" alt="" loading="lazy"><img class="img-ink" src="/assets/img/topics-ink/new-watch.svg" alt="" loading="lazy"><img class="img-claude" src="/assets/img/topics-claude/new-watch.svg" alt="" loading="lazy"><b style="font-weight:inherit">스마트워치</b></span></li>
</ul>
<p class="fm-note" style="left:0;top:620px;line-height:17.5px">흐린 과정은 아직 비공개입니다</p></div>`;

/* 2. 카드: 공개된 것은 주소로, 비공개는 이름(data-name)으로 찾는다. n 이름, m 이름 아래 글, of 속한 과정, t 설명, l 목록 */
var CARDS={
  "개발 업무": {"n": "개발 업무", "m": "클로드 입문", "t": "카페 키오스크 의뢰를 받아 회의, 조사, 견적을 거쳐 만들 것을 요구사항으로 정합니다.\n이어서 Claude Design으로 화면을 설계하고, 직접 눌러 볼 수 있는 시제품을 완성합니다.", "l": []},
  "문서 업무": {"of": "클로드 입문", "t": "회의, 문서, 메일처럼 회사에서 매일 하는 사무 업무를 Claude로 처리하는 방법을 배웁니다.\n이미 쓰던 문서를 넣어 정리하고, 필요할 때 다시 꺼내 씁니다.", "l": []},
  "영상 업무": {"of": "클로드 입문", "t": "소개와 홍보에 쓸 영상을 Claude와 함께 만드는 방법을 배웁니다.\n장면을 먼저 정하고, 영상으로 만들어 고칩니다.", "l": []},
  "디자인 업무": {"of": "클로드 입문", "t": "PPT 같은 발표 자료와 웹페이지를 Claude와 함께 만드는 방법을 배웁니다.\n홈페이지의 메인 화면을 직접 만들고 고칩니다.", "l": []},
  "코틀린 입문": {"t": "코틀린의 변수, 조건문, 반복문, null 안전성, 함수, data class를 배우고, 카페 주문을 처리하는 프로그램을 만듭니다.\nClaude Code에 코드를 맡기고, 테스트로 결과를 확인하고, 틀린 원인을 찾아 고칠 수 있게 됩니다.", "l": [["코틀린 기초", "12강"]]},
  "코틀린 실전": {"t": "Compose로 안드로이드 앱의 화면을 만들고, 주문을 기기에 저장하고, Firebase로 새 주문을 실시간으로 받습니다.\n카페 직원이 쓰는 주문 앱을 완성해 테스트하고, 서명해서 배포합니다.", "l": [["안드로이드 앱", "13강"]]},
  "AI 글래스": {"t": "손님이 카페 근처에서 글래스와 음성으로 주문하는 앱을 만듭니다.\n직원은 포스기를 보지 않고 지금 만들 주문, 잔 수, 만드는 순서를 글래스와 워치로 보면서 음료를 만듭니다.", "l": [["AI 글래스 앱", "14강"]]},
  "스마트워치": {"t": "새 주문을 워치의 진동으로 알리고, 워치의 버튼을 누르면 글래스 화면이 다음 단계로 넘어가는 앱을 만듭니다.\n워치 강의는 AI 글래스 앱 14강 안에 들어 있습니다.", "l": []},
  "/s001/": {"n": "AI Native", "m": "강의 34편", "t": "개발자가 회사에서 하는 일과 신입에게 필요한 지식, 실력, 태도를 알아보고, 컴퓨터의 탄생부터 생성형 AI까지 기술이 발전해 온 과정을 배웁니다.\n이를 바탕으로 맡고 싶은 업무를 정하고, 취업할 때까지 무엇을 공부하고 어떤 프로젝트를 할지 계획을 세웁니다.", "l": [["A. AI와 함께 성장하기", "13강"], ["B. 컴퓨터에서 AI까지", "21강"]]},
  "/s002/": {"n": "클로드 입문", "m": "Claude Basics · 강의 55편", "t": "Claude에게 자료를 주고 회의록, 견적표, 보고서, 발표 자료를 만들게 하는 방법과, 반복되는 업무를 Skill로 만들어 맡기는 방법을 배웁니다.\n이어서 Claude Design으로 카페 키오스크 화면을 설계하고, 직접 눌러 볼 수 있는 시제품을 만들어 포트폴리오로 공개합니다.", "l": [["A. Claude AI", "38강"], ["B. Claude Design", "17강"]]},
  "/s002/#unit-c020106": {"of": "클로드 입문", "t": "Claude가 만든 문서, 표, 웹 페이지를 다른 사람과 함께 보고 고치는 방법을 배웁니다.\n의뢰인의 답을 받는 페이지를 만듭니다.", "l": [["함께 고치는 문서와 표", ""], ["의뢰인의 답을 받는 페이지", ""], ["Explore에서 찾아 내 것으로 만들기", ""]]},
  "/s002/#t040": {"of": "클로드 입문", "l": [["Claude Design 시작하기", ""], ["디자인 시스템", ""], ["화면 설계와 시제품", ""], ["디자인의 활용과 포트폴리오", ""]], "t": "Claude Design으로 디자인 시스템과 화면을 만드는 방법을 배웁니다.\n눌러 볼 수 있는 카페 키오스크 시제품과 포트폴리오를 만듭니다."},
  "/s003/": {"n": "파이썬 입문", "m": "Python Basics · 강의 56편", "t": "파이썬의 변수, 자료형, 리스트, 딕셔너리, 조건문, 반복문을 배우고, 순서도를 그려 계산, 탐색, 정렬 문제를 풉니다.\nVS Code와 Claude Code로 프로그램을 실행하고, 결과가 틀린 원인을 찾아 고치고, GitHub에 올린 프로젝트를 다른 컴퓨터에서 실행할 수 있게 됩니다.", "l": [["A. 파이썬 기초", "25강"], ["B. 순서도 퀴즈", "14강"], ["C. 프로젝트 실행과 디버깅", "17강"]]},
  "C# 입문": {"n": "C# 입문", "m": "강의 23편", "t": "프로그램이 .NET에서 실행되는 방식과 C#의 문법, 객체지향 프로그래밍을 배웁니다.\n콘솔에서 실행되는 연락처 프로그램을 만들고, 기능을 더할 때 고칠 곳이 적은 구조로 바꿉니다.", "l": [["A. .NET과 C#이 실행되는 방식", "7강"], ["B. C# 객체지향", "16강"]]},
  "C# 실전": {"n": "C# 실전", "m": "강의 32편", "t": "콘솔에서 시작한 연락처 프로그램을 WPF와 SQLite를 쓰는 윈도우 앱으로 만듭니다.\n화면과 데이터를 나누는 MVVM 구조로 앱을 고쳐 다른 컴퓨터에 배포하고, 여러 사람이 접속하는 채팅 프로그램도 만듭니다.", "l": [["C. C# WPF와 MVVM", "20강"], ["D. 네트워크와 비동기", "12강"]]},
  "/s004/": {"n": "C#", "m": "강의 55편", "t": "C#의 문법과 객체지향 프로그래밍을 배우고, 콘솔에서 시작한 연락처 프로그램을 WPF와 SQLite를 쓰는 윈도우 앱으로 만듭니다.\n화면과 데이터를 나누는 MVVM 구조로 앱을 고쳐 다른 컴퓨터에 배포하고, 여러 사람이 접속하는 채팅 프로그램도 만듭니다.", "l": [["A. .NET과 C#이 실행되는 방식", "7강"], ["B. C# 객체지향", "16강"], ["C. C# WPF와 MVVM", "20강"], ["D. 네트워크와 비동기", "12강"]]},
  "/s004/#t122": {"of": "C#", "l": [["WPF 화면 만들기", ""], ["SQLite 연락처 앱", ""], ["데이터 바인딩과 MVVM", ""], ["CommunityToolkit.Mvvm", ""], ["서비스와 메시지", ""], ["시험과 완성", ""]], "t": "WPF와 MVVM으로 윈도우 앱을 만드는 방법을 배웁니다.\n계산기를 만들고, 입력한 내용을 SQLite에 저장하는 연락처 앱을 완성합니다."},
  "/s005/": {"n": "C", "m": "강의 62편", "t": "C의 문법과 포인터를 배우고, 소스 코드가 실행 파일이 되어 메모리에서 실행되는 과정을 확인합니다.\n구조체와 큐로 가장 짧은 길을 찾는 미로 찾기 프로그램을 완성하고, 프로그램의 변수와 포인터가 메모리의 어디에 저장되는지 설명할 수 있게 됩니다.", "l": [["A. C 시작하기", "9강"], ["B. C 순서도 퀴즈", "22강"], ["C. C 프로그램이 실행되기까지", "8강"], ["D. C 포인터", "10강"], ["E. 포인터로 완성하는 미로 찾기", "8강"], ["F. C 네트워크(추가 과목)", "5강"]]},
  "/s006/": {"n": "딥러닝", "m": "Deep Learning · 강의 72편", "t": "1차 함수에서 시작해 퍼셉트론, 경사하강법, 역전파를 직접 계산하며 신경망이 학습하는 원리를 배웁니다.\n모델의 성능을 검증하는 방법과 이미지, 자연어, 생성 모델을 실습하고, 기판 불량 찾기, 안전모 미착용 알림, 얼굴 인증, 고객 문의 분류 프로그램을 만듭니다.", "l": [["A. 신경망의 원리", "32강"], ["B. 모델 검증과 이미지", "16강"], ["C. 자연어와 생성 모델", "12강"], ["D. Deep Learning 프로젝트", "12강"]]},
  "/s006/#t232": {"of": "딥러닝", "l": [["믿을 수 있는 점수", ""], ["이미지를 보는 합성곱", ""], ["적은 사진으로 배우기", ""]], "t": "모델의 성능을 검증하는 방법과 합성곱 신경망을 배웁니다.\n손글씨를 인식하는 모델과 적은 사진으로 학습하는 모델을 만듭니다."},
  "/s006/#t234": {"of": "딥러닝", "l": [["문장을 숫자로", ""], ["순서를 기억하는 모델", ""], ["어텐션", ""], ["만들어 내는 모델", ""], ["배운 것으로 도전하기", ""]], "t": "임베딩, LSTM, 어텐션, GAN의 원리를 배웁니다.\n뉴스와 영화 리뷰를 분류하는 모델과 손글씨를 생성하는 모델을 만듭니다."},
  "/s07/": {"n": "ROS2", "m": "비공개", "t": "로봇을 직접 조립해 바퀴의 속도를 제어하고, ROS2로 로봇과 컴퓨터를 연결해 키보드로 조종합니다.\n로봇이 라이다로 측정한 거리로 지도를 만들어 목표 지점까지 스스로 이동하고, 카메라로 공을 찾아 따라가게 만듭니다.", "l": [["A. 로봇의 몸과 바퀴", ""], ["B. ROS2로 로봇과 연결하기", ""], ["C. 지도와 자율주행", ""], ["D. 카메라와 임무", ""]]},
  "/s08/": {"n": "개발 환경", "m": "강의 35편", "t": "VS Code, Git, Claude Code, Python, Docker처럼 수업에 필요한 프로그램을 윈도우, 우분투, 맥에 설치하고, 제대로 실행되는지 확인합니다.\n모든 강의를 들을 필요는 없으며, 듣고 있는 과목에서 안내하는 강의만 골라 봅니다.", "l": [["A. 공통", "19강"], ["B. 기술", "16강"]]},
  "/s09/": {"n": "파이썬 실전", "m": "Python Developer · 강의 65편", "t": "함수와 클래스로 프로그램을 나누는 객체지향 프로그래밍을 배우고, PySide6로 데스크톱 앱을 만듭니다.\n계산기, 메모장, 카페 키오스크를 차례로 만들고, 완성한 키오스크를 Python이 설치되지 않은 컴퓨터에서도 실행할 수 있는 프로그램으로 만들어 다른 사람에게 전달합니다.", "l": [["A. 객체지향", "28강"], ["B. UI - PySide6", "37강"]]},
  "/s09/#t112": {"of": "파이썬 실전", "l": [["함수", ""], ["간단한 프로그램", ""], ["함수와 모듈로 나누기", ""], ["객체지향은 왜 필요할까?", ""], ["캡슐화", ""], ["상속, 다형성, 추상화", ""]], "t": "함수와 클래스, 캡슐화, 상속, 다형성, 추상화를 배웁니다.\n기능이 늘어나도 고치기 쉽게 프로그램을 나눌 수 있게 됩니다."},
  "/s09/#t113": {"of": "파이썬 실전", "l": [["첫 창과 시그널·슬롯", ""], ["Designer와 레이아웃", ""], ["리소스와 재사용 위젯", ""], ["메모장으로 배우는 파일과 편집", ""], ["화면과 데이터의 분리", ""], ["Claude와 만드는 카페 키오스크", ""], ["만든 앱을 다른 사람에게 넘기기", ""]], "t": "PySide6로 창, 버튼, 메뉴가 있는 데스크톱 앱을 만드는 방법을 배웁니다.\n계산기, 메모장, 카페 키오스크를 만듭니다."},
  "/s10/": {"n": "파이썬 심화", "m": "Python Engineer · 강의 63편", "t": "세 과목 중 필요한 과목을 골라 듣습니다.\nPySide6 앱으로 아두이노의 센서와 모터를 제어하거나, 여러 사람이 대화하고 파일을 주고받는 채팅 프로그램을 만들거나, FastAPI로 만든 채팅 서버를 AWS에 배포해 인터넷에서 접속할 수 있게 합니다.", "l": [["A. 아두이노 프로젝트", "9강"], ["B. 네트워크 프로그래밍", "30강"], ["C. 웹서버와 배포", "24강"]]},
  "/s10/#t114": {"of": "파이썬 심화", "l": [["첫 제어와 통신", ""], ["멈추지 않는 수신", ""], ["센서와 출력 장치", ""]], "t": "아두이노 보드와 PC 프로그램이 통신하는 방법을 배웁니다.\n센서 값을 화면에 표시하고 LED와 모터를 제어하는 프로그램을 만듭니다."},
  "/s10/#t116": {"of": "파이썬 심화", "l": [["두 프로그램의 연결", ""], ["동시 접속과 전체 채팅", ""], ["메시지 규칙과 경계", ""], ["터미널에서 GUI 채팅으로", ""], ["사용자 목록과 귓속말", ""], ["파일 전송과 통합", ""]], "t": "소켓과 스레드로 여러 컴퓨터가 통신하는 방법을 배웁니다.\n전체 채팅, 귓속말, 파일 전송이 되는 채팅 프로그램을 만듭니다."},
  "/s10/#t118": {"of": "파이썬 심화", "l": [["웹으로 옮기는 채팅", ""], ["로그인과 서버의 기록", ""], ["컨테이너와 실행 환경", ""], ["클라우드 서버 배포", ""], ["배포 이후의 개발", ""]], "t": "FastAPI로 웹 서버를 만들고, Docker와 AWS EC2로 배포하는 방법을 배웁니다.\n로그인 기능이 있는 채팅 서버를 인터넷에 공개합니다."},
  "/s11/": {"n": "클로드 실전", "m": "Claude Developer · 강의 26편", "t": "Claude Code로 카페 키오스크 디자인을 브라우저에서 주문할 수 있는 프로그램으로 만듭니다.\n오류의 원인을 찾아 고치는 방법과 Git, GitHub로 변경을 기록하고 다른 사람과 함께 개발하는 방법을 배워, 완성한 키오스크를 인터넷에 공개합니다.", "l": [["앱에서 시작하기", ""], ["카페 키오스크 만들기", ""], ["기록하고 되돌리기", ""], ["이어서 일하게 하기", ""], ["제대로 되는지 확인하기", ""], ["GitHub에서 함께 개발하기", ""], ["넓혀 쓰고 공개하기", ""]]},
  "/s11/#t050": {"of": "클로드 실전", "l": [["앱에서 시작하기", ""], ["카페 키오스크 만들기", ""], ["기록하고 되돌리기", ""], ["이어서 일하게 하기", ""], ["제대로 되는지 확인하기", ""], ["GitHub에서 함께 개발하기", ""], ["넓혀 쓰고 공개하기", ""]], "t": "Claude Code에게 개발을 맡기고, 결과를 확인하고 고치는 방법을 배웁니다.\n카페 키오스크 디자인을 실제로 주문을 받는 프로그램으로 만듭니다."},
  "/s11/#unit-ch-050-d": {"of": "클로드 실전", "t": "코드를 GitHub에 올리고, 브랜치와 Pull Request로 함께 개발하는 방법을 배웁니다.\n서로의 변경을 검토하고 합칠 수 있게 됩니다.", "l": [["GitHub에 올리고 내려받기", ""], ["브랜치와 충돌", ""], ["두 사람이 함께 고칠 때", ""], ["Pull Request로 검토받고 합치기", ""]]},
  "/s12/": {"n": "클로드 심화", "m": "Claude Engineer · 강의 61편", "t": "내 컴퓨터에서 실행하는 언어 모델에 매장 문서를 찾는 RAG와 재고를 조회하고 발주하는 MCP 도구를 연결해, 직원의 질문에 답하는 매장 도우미 앱을 만듭니다.\n이어서 Claude Code가 정한 규칙을 지키고, 테스트를 통과할 때까지 코드를 고치고, 여러 에이전트로 일을 나눠 하도록 개발 환경을 만듭니다.", "l": [["A. 로컬 LLM, RAG, MCP", "30강"], ["B. AI Engineering", "31강"]]},
  "/s12/#t210": {"of": "클로드 심화", "l": [["내 컴퓨터에서 모델 실행하기", ""], ["내 앱에 모델 넣기", ""], ["말로 주문받기", ""], ["문서에서 근거 찾기 (RAG)", ""], ["도구 연결하기 (MCP)", ""], ["매장 도우미 완성하기", ""]], "t": "AI 모델을 내 컴퓨터에서 실행하고 앱에 연결하는 방법을 배웁니다.\n말로 주문을 받고 재고를 알려 주는 매장 도우미 앱을 만듭니다."},
  "/s12/#unit-ch-210-j": {"of": "클로드 심화", "t": "질문과 관련된 문단을 문서에서 찾아 AI 모델에 전달하는 방법을 배웁니다.\n근거를 함께 보여 주며 답하는 기능을 만듭니다.", "l": [["답변의 근거가 될 문단 찾기", ""], ["뜻이 가까운 문단 찾기", ""], ["근거를 보여 주며 답하기", ""]]},
  "/s12/#unit-ch-220-b": {"of": "클로드 심화", "t": "AI가 정해 둔 규칙을 지키며 일하도록 작업 폴더를 구성하는 방법을 배웁니다.\n결과를 검사할 기준과 결정한 이유, 막아야 할 동작을 폴더에 넣습니다.", "l": [["맞는 답을 먼저 정하고 맡기기", ""], ["결정한 이유 남기기", ""], ["부탁하는 것과 막는 것", ""]]},
  "/s12/#unit-ch-220-d": {"of": "클로드 심화", "t": "만드는 AI와 확인하는 AI를 나누고, 여러 AI에게 일을 나눠 맡기는 방법을 배웁니다.\n여러 AI가 함께 직원 안내서를 완성하게 합니다.", "l": [["만든 AI와 확인하는 AI 나누기", ""], ["다른 AI에게 일을 맡기는 방법", ""], ["여러 에이전트가 하나의 결과물 만들기", ""], ["여러 AI를 쓰면 더 좋아질까?", ""]]},
  "Testing & Security": {"l": [], "t": "요구사항으로 테스트 케이스를 만들고, 코드를 고칠 때마다 자동으로 실행되는 테스트를 작성합니다.\n입력값, 로그인, 권한에서 보안 약점을 찾아 고친 뒤 보안 점검 보고서를 쓰고, GS인증과 ISMS 같은 소프트웨어 인증과 보안 인증의 종류와 절차를 알아봅니다."},
  "IoT": {"l": [], "t": "ESP32로 매장의 온도, 습도, 밝기를 측정하고, 측정한 값을 라즈베리 파이에 모아 AWS로 보냅니다.\n매장 밖에서도 웹 화면으로 값을 확인하고 이상이 생기면 메일을 받는 시스템을 만들며, 연결이 끊긴 곳을 찾아 고치는 방법을 배웁니다."},
  "클라우드": {"l": [], "t": "채팅 서버를 AWS에 배포하면서 접근 권한과 네트워크를 설정하고, 대화 기록은 RDS에, 사진은 S3에 저장합니다.\nGitHub에 합친 코드가 서버에 자동으로 배포되게 만들고, 서버가 멈춘 원인을 찾고 요금을 줄이는 방법을 배운 뒤, 직접 만든 프로그램도 AWS에 배포합니다."},
  "iOS 입문": {"l": [], "t": "맥에서 Swift의 변수, 조건문, 옵셔널, 배열, 반복문, 함수를 배우고, 순서도를 그려 계산, 탐색, 정렬 문제를 풉니다.\nXcode와 Claude Code로 프로그램을 실행하고, 결과가 틀린 원인을 찾아 고치고, GitHub에 올린 프로젝트를 다른 맥에서 실행할 수 있게 됩니다."},
  "iOS 실전": {"l": [], "t": "Swift의 구조체, 클래스, 프로토콜로 객체지향 프로그래밍을 배우고, SwiftUI로 맥, 아이폰, 아이패드에서 실행되는 앱을 만듭니다.\n계산기, 메모장, 카페 키오스크를 만든 뒤, 직접 정한 주제로 앱을 완성해 GitHub와 포트폴리오에 올립니다."},
  "iOS 심화": {"l": [], "t": "세 과목 중 필요한 과목을 골라 듣습니다.\n맥과 아이폰 앱에서 블루투스로 아두이노의 센서와 모터를 제어하거나, Firebase로 로그인과 대화 저장 기능이 있는 채팅 앱을 만들거나, 만든 앱을 TestFlight로 시험 배포하고 App Store에 출시하는 방법을 배웁니다."}
};

/* 3. 휴대폰 순서: 맵의 선 하나가 한 줄. from은 갈라져 나온 과정, gray는 회색 선. 작은 과정은 적지 않는다 */
var LINES=[
  {go:['AI Native','클로드 입문','클로드 실전','파이썬 입문','파이썬 실전','파이썬 심화','클로드 심화']},
  {from:'클로드 실전',gray:1,go:['iOS 입문','iOS 실전','iOS 심화','IoT']},
  {from:'클로드 실전',gray:1,go:['C# 입문','C# 실전']},
  {from:'클로드 실전',gray:1,go:['C','ROS2']},
  {from:'클로드 실전',gray:1,go:['코틀린 입문','코틀린 실전']},
  {from:'파이썬 심화',go:['딥러닝']},
  {from:'파이썬 심화',go:['Testing & Security']},
  {from:'파이썬 심화',gray:1,go:['클라우드']}
];

/* 4. 스타일. 맵의 기본 스타일(.fm)은 site.css에 있다 */
var CSS=`
/* 뜨는 카드: 밝은 카드, 코랄 테두리, 그림자. 뜨는 동안 나머지 흐름도는 옅어진다 */
#flow-tip.flow-tip { --tx:50%; width:340px; padding:20px 22px; border:2px solid var(--accent); border-radius:16px; background:var(--bg); color:var(--text); box-shadow:0 2px 6px rgba(20,20,19,.08),0 20px 48px -6px rgba(20,20,19,.28); z-index:20; animation:tip-in .2s cubic-bezier(.2,.9,.3,1.15); transform-origin:var(--tx) var(--ty,0) }
@keyframes tip-in { from { opacity:0; transform:translateY(var(--from,10px)) scale(.95) } }
#flow-tip::after { content:""; position:absolute; width:15px; height:15px; background:var(--bg); border:solid var(--accent); border-width:2px 0 0 2px; border-radius:3px 0 0 0; box-sizing:border-box }
#flow-tip[data-side=below]::after { top:-9px; left:calc(var(--tx) - 9.5px); transform:rotate(45deg) }
#flow-tip[data-side=above]::after { bottom:-9px; left:calc(var(--tx) - 9.5px); transform:rotate(225deg) }
#flow-tip[data-side=right]::after { left:-9px; top:calc(var(--tyy) - 9.5px); transform:rotate(-45deg) }
#flow-tip[data-side=left]::after { right:-9px; top:calc(var(--tyy) - 9.5px); transform:rotate(135deg) }
.tip-h { display:flex; align-items:center; gap:12px }
.tip-h img { width:44px; height:44px; flex:none }
.tip-h b { display:block; font-size:18px; font-weight:700; line-height:1.3; letter-spacing:-.01em }
.tip-h small { display:block; margin-top:1px; font-size:13px; line-height:1.4; color:var(--muted) }
.tip-t { margin:14px 0 0; font-size:14.5px; line-height:1.6; word-break:keep-all; color:var(--text-2); white-space:pre-line; text-wrap:pretty }
#flow-tip ul { list-style:none; margin:14px 0 0; padding:12px 0 0; border-top:1px solid var(--line); display:grid; gap:5px }
#flow-tip li { display:flex; justify-content:space-between; gap:14px; font-size:13.5px; line-height:1.5; word-break:keep-all }
#flow-tip li i { flex:none; font-style:normal; color:var(--muted); font-variant-numeric:tabular-nums }
.fm-n img { transition:transform .2s cubic-bezier(.2,.9,.3,1.3) }
.fm > svg, .fm-n, .fm-start { transition:opacity .18s }
.fm:has(.fm-n.on) > :is(svg, .fm-start), .fm:has(.fm-n.on) .fm-n:not(.on) { opacity:.3 }
.fm-n.on img, .fm-n.on a:hover img { transform:translateY(-3px) scale(1.08); opacity:1 }
@media (prefers-reduced-motion:reduce) { #flow-tip.flow-tip { animation:none } .fm-n img, .fm > svg, .fm-n, .fm-start { transition:none } }
/* 「시작」: 개발 환경 바로 위, 아티팩트와 Claude Code가 있는 윗줄. 왼쪽을 개발 환경 아이콘에 맞춘다. 창 크기와 상관없이 같은 자리 */
.fm .fm-start { left: 6.5px !important; top: 4px !important; transform: none !important; }
.fm > svg.own path.o-c { fill: color-mix(in srgb, var(--accent) 6%, var(--bg)); } .fm > svg.own path.o-p { fill: color-mix(in srgb, #ffd43b 11%, var(--bg)); }
.fm > svg.own path[class^="b-"] { fill: none; stroke-width: 1.75; stroke-linecap: round; stroke: color-mix(in srgb, var(--accent) 72%, var(--bg)); } .fm > svg.own path.b-p { stroke: #dfb021; }
.fm > svg.own { pointer-events: none; overflow: visible; }
.seal { position: absolute; z-index: 2; pointer-events: none; overflow: visible; transform: rotate(-13deg); --ink: color-mix(in srgb, var(--accent) 78%, var(--text)); }
.seal .g { fill: var(--bg); } .seal .l { stroke: var(--ink); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.seal text { fill: var(--ink); font: 800 15.5px/1 var(--font-sans, "Pretendard Variable"), "Pretendard Variable", sans-serif; text-anchor: middle; }
.fm .seal { left: 36px; top: -16px; }
/* 강의 소개 페이지의 맵 */
.wrap:has(.cmap) { container-type: inline-size; }
.cmap { margin: 0; }
.cmap .fm-note { display: none; }
#flow-tip.pin { width: 330px; pointer-events: auto; animation: none; }
#flow-tip.pin .tip-t { margin-top: 12px; font-size: 14px; line-height: 1.55; }
#flow-tip.pin ul { margin-top: 12px; padding-top: 10px; gap: 3px; }
.fm:has(.fm-n.here.on) .fm-n.here { opacity: 1; }
.cmap .fm-n.here > * { color: var(--accent-ink, var(--accent)); }
.cpath { position: relative; margin: 20px -20px 0; padding: 12px 20px 2px; overflow-x: auto; scrollbar-width: none; }
.cpath::-webkit-scrollbar { display: none; }
.cpath ol { display: flex; width: max-content; margin: 0 auto 0 0; padding: 0; list-style: none; }
.cpath li { position: relative; width: 84px; flex: none; text-align: center; font-size: 12.5px; font-weight: 600; line-height: 1.35; }
.cpath a { display: block; color: var(--text); }
.cpath img { width: 40px; height: 40px; margin: 6px auto 8px; }
.cpath .img-main { display: block; } [data-theme="paper"] .cpath .img-ink, [data-theme="claude"] .cpath .img-claude { display: block; }
[data-theme="paper"] .cpath .img-main, [data-theme="claude"] .cpath .img-main { display: none; }
.cpath li:not(:last-child)::after { content: ""; position: absolute; left: calc(50% + 27px); top: 25px; width: 21px; height: 3px; background: var(--accent); }
.cpath li:not(:last-child)::before { content: ""; position: absolute; left: calc(50% + 48px); top: 21.5px; border: solid transparent; border-width: 5px 0 5px 7px; border-left-color: var(--accent); }
.cpath li.gn::after { height: 2px; top: 25.5px; background: color-mix(in srgb, var(--muted) 50%, var(--bg)); } .cpath li.gn::before { border-left-color: color-mix(in srgb, var(--muted) 50%, var(--bg)); }
.cpath li.dash::after { background: repeating-linear-gradient(90deg, color-mix(in srgb, var(--muted) 50%, var(--bg)) 0 5px, transparent 5px 8px); }
.cpath li.no::after, .cpath li.no::before { display: none; }
.cpath li:not(.here) :is(img, b) { opacity: .42; } .cpath li b { display: block; font-weight: inherit; word-break: keep-all; }
.cpath .here { font-size: 14px; font-weight: 700; } .cpath .here a { color: var(--accent-ink, var(--accent)); }
.cpath .here img { width: 52px; height: 52px; margin: 0 auto 6px; }
.cpath .here:not(:last-child)::after { left: calc(50% + 32px); width: 16px; }
@media (min-width: 761px) { .cpath { margin-inline: 0; padding-inline: 0; } }
@media (min-width: 1024px) { @container (min-width: 860px) {
  .cpath { display: none; }
  .page-head:has(.cmap) { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 18px; align-items: end; padding-top: 32px; }
  .page-head:has(.cmap) > :not(.page-title, .page-desc) { grid-column: 1 / -1; min-width: 0; }
  .page-head:has(.cmap) > .page-desc { margin: 0 0 9px; }
  .page-head:has(.cmap) > .topic-intro { margin-top: 18px; }
  .cmap { margin-top: 26px; }
} }
/* 제목과 맵 사이를 맵의 줄 사이와 같게 */
.cat-home:not(.cmap) > .fm { margin-top: 27px; }
/* 큰 과정에 딸린 작은 과정: 큰 아이콘 오른쪽에 작은 아이콘만 한 줄로 바짝 붙인다. 마우스를 올리면 이름이 뜬다 */
.fm-more { --s: 22px; position: absolute; display: flex; gap: 3px; cursor: pointer; }
.fm-more > * { position: relative; display: block; flex: none; width: var(--s); height: var(--s); }
.fm-n .fm-more { left: calc(var(--z) + 6px); top: calc((var(--z) - var(--s)) / 2); }
:is(.fm-n, .cpath li, .cat-card) .fm-more img { display: block; width: var(--s); height: var(--s); margin: 0; transform: none; opacity: 1; }
:is(.fm-n, .cat-card, .cpath li) .fm-more .fmore-soon img { opacity: .58; }
:is(.fm-n, .cpath li, .cat-card) .fm-more :is(.img-ink, .img-claude), [data-theme="paper"] :is(.fm-n, .cpath li, .cat-card) .fm-more .img-main, [data-theme="claude"] :is(.fm-n, .cpath li, .cat-card) .fm-more .img-main { display: none; }
[data-theme="paper"] :is(.fm-n, .cpath li, .cat-card) .fm-more .img-ink, [data-theme="claude"] :is(.fm-n, .cpath li, .cat-card) .fm-more .img-claude { display: block; }
.fm-more b { display: none; position: absolute; z-index: 25; left: 50%; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 3px 10px 4px; border: 1.5px solid var(--accent); border-radius: 8px; background: var(--bg); color: var(--text); font-size: 13.5px; font-weight: 600; line-height: 1.35; letter-spacing: 0; white-space: nowrap; pointer-events: none; box-shadow: 0 6px 18px -4px rgba(20,20,19,.28); }
.fm .fm-more > :is(:hover, :focus-visible) b { display: block; } .fm .fm-more > :is(:hover, :focus-visible) img { opacity: 1; transform: scale(1.14); }
.fm-n:has(.fm-more > :is(:hover, :focus-visible)) { z-index: 25; } .fm:has(.fm-n.on) .fm-n:not(.on):has(.fm-more > :is(:hover, :focus-visible)) { opacity: 1; }
/* 클로드 입문 아래에 이름까지 늘 보이는 세 갈래 */
.fm-n.part > * { gap: 7px; }
.fm:has(.fm-n.on > [href="/s002/"]) .fm-n.part { opacity: 1; }
#flow-pop:has(.fmore-r > :nth-child(4)) { width: min(348px, 100vw - 24px); padding-inline: 12px; } #flow-pop .fmore-r:has(> :nth-child(4)) { gap: 6px; } #flow-pop .fmore-r:has(> :nth-child(4)) > * { padding-inline: 2px; font-size: 12.5px; }
@media (max-width: 374px) { .cat-card .fm-more:has(> :nth-child(4)) { --s: 18px; } }
@media (max-width: 339px) { .cat-card .fm-more:has(> :nth-child(4)) { --s: 15px; gap: 2px; } #flow-pop .fmore-r:has(> :nth-child(4)) > * { font-size: 11.5px; } }
/* 휴대폰과 좁은 창: 한 줄로 붙이고, 누르면 이름이 있는 말풍선이 열린다 */
.cpath .fm-more { --s: 18px; position: relative; justify-content: center; margin-top: 7px; } .cpath li:not(.here) .fm-more { opacity: .42; }
.cat-card .fm-more { position: relative; grid-column: 1 / -1; justify-content: start; margin-top: 4px; }
.cpath .fm-more::after, .cat-card .fm-more::after { content: ""; position: absolute; inset: -9px -6px; }
@media (max-width: 760px) { .cat-card .fm-more { position: absolute; left: 42px; top: 20px; margin: 0; } }
#flow-tip.has-more { pointer-events: auto; }
.fmore-h { margin: 14px 0 8px; padding-top: 12px; border-top: 1px solid var(--line); font-size: 12.5px; font-weight: 600; line-height: 1.4; color: var(--muted); }
.fmore-r { display: flex; gap: 8px; }
.fmore-r > * { flex: 1; min-width: 0; display: grid; justify-items: center; gap: 5px; padding: 10px 4px 8px; border-radius: 10px; background: color-mix(in srgb, var(--accent) 6%, var(--bg)); color: var(--text); font-size: 13px; line-height: 1.35; }
.fmore-r a:hover { background: color-mix(in srgb, var(--accent) 13%, var(--bg)); color: var(--text); }
.fmore-r img { width: 30px; height: 30px; } .fmore-r b { font-weight: 600; white-space: nowrap; }
.fmore-r .fmore-soon { color: var(--muted); } .fmore-r .fmore-soon img { opacity: .58; }
[data-theme="paper"] .fmore-r .img-main, [data-theme="claude"] .fmore-r .img-main { display: none; }
#flow-pop { position: absolute; z-index: 30; box-sizing: border-box; width: 290px; padding: 14px 16px 16px; border: 2px solid var(--accent); border-radius: 14px; background: var(--bg); color: var(--text); box-shadow: 0 2px 6px rgba(20,20,19,.08), 0 20px 48px -6px rgba(20,20,19,.28); }
#flow-pop::after { content: ""; position: absolute; top: -9px; left: calc(var(--tx) - 7.5px); box-sizing: border-box; width: 15px; height: 15px; border: solid var(--accent); border-width: 2px 0 0 2px; border-radius: 3px 0 0 0; background: var(--bg); transform: rotate(45deg); }
#flow-pop .fmore-h { margin-top: 0; padding-top: 0; border: 0; }
`;

/* 5. 그리기 */
var css=document.getElementById('flow-map-css')||document.createElement('style');
css.id='flow-map-css';css.textContent=CSS;if(!css.parentNode)(document.currentScript||document.head.lastChild).after(css);
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
function link(n){var a=n.querySelector(':scope > a');return a?a.getAttribute('href'):'';}
function nameOf(n){return n.querySelector('b').textContent;}

function draw(spot){
  var parent=spot.parentNode,bag=el('div');bag.innerHTML=MAP;
  var map=bag.firstElementChild,MORE={},HERE=null,out=[];
  /* 작은 과정은 맵에서 빼서 속한 큰 과정(data-in)의 옆 묶음과 말풍선에 넣는다 */
  map.querySelectorAll('[data-in]').forEach(function(n){(MORE[n.dataset.in]=MORE[n.dataset.in]||[]).push(n);if(!('part' in n.dataset))n.remove();});
  var nodes=[].slice.call(map.querySelectorAll('.fm-n'));
  nodes.forEach(function(n){var m=MORE[nameOf(n)];if(m&&!('part' in m[0].dataset))n.append(badge(nameOf(n),m));});
  var isHome=!!parent.closest('.cat-home');
  if(!isHome){
    var page=(location.pathname.match(/^\/[^\/]+/)||[''])[0]+'/',mine=nodes.filter(function(n){return link(n)===page;});
    HERE=mine.filter(function(n){return !n.classList.contains('sub');})[0]||mine[0];if(!HERE)return;
    HERE.classList.add('here');
    /* 두 과정이 한 소개 페이지를 쓰면(data-with) 함께 밝힌다 */
    nodes.forEach(function(n){if(n.dataset.with===nameOf(HERE))n.classList.add('here');});
  }
  var tip=el('div','flow-tip');tip.id='flow-tip';tip.setAttribute('role',isHome?'tooltip':'note');tip.hidden=true;
  if(isHome)out=[map,tip];
  else{
    var sec=el('section','cat-home cat-fields cmap');sec.setAttribute('aria-label','강의 분야 맵');
    /* 안내 글을 뺀 만큼 높이를 줄인다. 줄이 늘거나 줄어도 맨 아래 이름에 맞는다 */
    map.style.height=Math.ceil(Math.max.apply(null,nodes.map(function(n){
      var s=n.style,z=parseFloat(s.getPropertyValue('--z'));return parseFloat(s.top)+z+(n.classList.contains('m-b')?4+parseFloat(s.fontSize)*1.25:0);
    })))+2+'px';
    sec.append(map,tip);out=[sec,path(nodes,HERE,MORE)];
  }
  out.forEach(function(e){spot.before(e);});
  if(out[1]!==tip){var h=out[1].querySelector('.here');out[1].scrollLeft=h.offsetLeft+h.offsetWidth/2-out[1].clientWidth/2;}
  var stop=new AbortController();run(map,tip,HERE,stop.signal,MORE);
  /* 휴대폰: 메인은 과정 칸, 소개 페이지는 아이콘 줄에 같은 묶음을 붙인다 */
  if(isHome)nodes.forEach(function(n){
    var m=MORE[nameOf(n)],c=m&&link(n)&&parent.querySelector('.cat-card[href="'+link(n).split('#')[0]+'"]');if(!c)return;
    var g=badge(nameOf(n),m,true);c.append(g);out.push(g);
  });
  out.push(popup(isHome?parent.querySelectorAll('.cat-card'):out[1].querySelectorAll('a'),MORE,stop.signal));
  spot.flowClear=function(){stop.abort();out.forEach(function(e){e.remove();});};
}

/* 큰 과정에 붙는 작은 아이콘 묶음과, 말풍선에 이름과 함께 나오는 작은 아이콘 */
function badge(name,list,flat){ /* flat: 휴대폰. 묶음 전체가 단추 하나이고, 맵에서는 아이콘마다 자기 강의로 간다 */
  var g=el(flat?'span':'div','fm-more');g.dataset.of=name;
  if(flat){g.setAttribute('role','button');g.tabIndex=0;g.setAttribute('aria-label',('part' in list[0].dataset?'클로드 입문의 네 갈래':name+'에서 넓혀 배우는 분야 '+list.length+'개')+' 보기');}
  list.forEach(function(n){
    var a=flat?el('span'):n.firstElementChild.cloneNode(true);if(n.classList.contains('soon'))a.className='fmore-soon';
    if(flat)n.querySelectorAll('img').forEach(function(i){a.append(i.cloneNode());});g.append(a);
  });
  return g;
}
function tiles(list,name){
  var f=document.createDocumentFragment(),r=el('div','fmore-r');
  list.forEach(function(n){var a=n.firstElementChild.cloneNode(true);a.className=n.classList.contains('soon')?'fmore-soon':'';a.querySelectorAll('img').forEach(function(i){i.loading='eager';});r.append(a);});
  f.append(el('p','fmore-h','part' in list[0].dataset?'클로드 입문의 네 갈래':(name?name+'에서 ':'')+'넓혀 배우는 분야'),r);return f;
}
function popup(places,MORE,signal){
  var pop=el('div'),now=null,on={signal:signal};pop.id='flow-pop';pop.hidden=true;document.body.append(pop);
  function shut(){pop.hidden=true;now=null;}
  function open(g){
    if(now===g){shut();return;}now=g;pop.replaceChildren(tiles(MORE[g.dataset.of],g.dataset.of));pop.hidden=false;
    var b=g.getBoundingClientRect(),c=b.left+b.width/2,w=pop.offsetWidth,x=Math.max(12,Math.min(c-w/2,document.documentElement.clientWidth-12-w));
    pop.style.left=x+scrollX+'px';pop.style.top=b.bottom+12+scrollY+'px';pop.style.setProperty('--tx',c-x-2+'px');
  }
  [].forEach.call(places,function(p){
    var g=p.querySelector('.fm-more');if(!g)return;
    g.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open(g);},on);
    g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(g);}},on);
  });
  document.addEventListener('click',function(e){if(now&&!pop.contains(e.target))shut();},on);
  addEventListener('keydown',function(e){if(e.key==='Escape')shut();},on);addEventListener('resize',shut,on);
  return pop;
}

/* 휴대폰과 좁은 창: 시작부터 지금 과정까지, 그리고 그다음을 아이콘 한 줄로 */
function path(nodes,HERE,MORE){
  var by={},me=nameOf(HERE);nodes.forEach(function(n){by[nameOf(n)]=n;});
  function upto(name){ /* 그 과정까지 오는 길 */
    var L=LINES.filter(function(l){return l.go.indexOf(name)>=0;})[0];if(!L)return null;
    var go=L.go.map(function(n,i){return {n:n,gray:L.gray,first:!i};}),i=L.go.indexOf(name),pre=L.from?upto(L.from).before:[];
    return {before:pre.concat(go.slice(0,i+1)),after:go.slice(i+1)};
  }
  var r=upto(me),seq=r?r.before.concat(r.after):[{n:me,alone:1}].concat(LINES[0].go.map(function(n){return {n:n};}));
  var nav=el('nav','cpath'),ol=el('ol');nav.setAttribute('aria-label','강의 분야에서 지금 과정의 자리');
  seq=seq.filter(function(s){return by[s.n];});
  seq.forEach(function(s,i){
    var li=el('li'),a=el('a'),next=seq[i+1];a.href=link(by[s.n])||'#';if(!link(by[s.n]))a.removeAttribute('href');
    if(s.n===me)a.setAttribute('aria-current','page');if(by[s.n].classList.contains('here'))li.classList.add('here');
    if(s.alone)li.classList.add('no');else if(next&&next.gray)li.classList.add('gn');
    if(next&&(next.n==='IoT'||next.n==='클라우드'))li.classList.add('dash');
    by[s.n].querySelectorAll(':scope > :not(.fm-more) img').forEach(function(m){a.append(m.cloneNode());});
    a.append(el('b','',s.n));if(MORE[s.n])a.append(badge(s.n,MORE[s.n],true));li.append(a);ol.append(li);
  });
  nav.append(ol);return nav;
}

function run(map,tip,HERE,signal,MORE){
  var home=tip.parentNode,now=null,timer=0,away=false,on={signal:signal},soft={signal:signal,passive:true};
  function card(node){ /* 글은 과정 화면의 소개 글, 과목, 챕터, 강의 이름을 그대로 쓴다 */
    var a=node.querySelector(':scope > a'),q=node.dataset,k=q.card&&node!==HERE?q.card:a&&q.count!=='비공개'?a.getAttribute('href'):q.name,D=CARDS[k];if(!D||!(D.t||D.l.length))return null;
    var f=document.createDocumentFragment(),h=el('div','tip-h'),w=el('span');
    node.querySelectorAll(':scope > :not(.fm-more) img').forEach(function(i){i=i.cloneNode();i.loading='eager';h.appendChild(i);});
    var n=q.count,num=/^[0-9]+$/.test(n||'')?'강의 '+n+'편':n;
    w.append(el('b','',D.n||q.name),el('small','',D.m||[D.of,num].filter(Boolean).join(' · ')));h.appendChild(w);f.appendChild(h);
    if(D.t)f.appendChild(el('p','tip-t',D.t));
    if(MORE[nameOf(node)]&&!parts(node))f.appendChild(tiles(MORE[nameOf(node)]));
    if(D.l.length){var u=el('ul');D.l.forEach(function(r){var l=el('li');l.appendChild(el('span','',r[0]));if(r[1])l.appendChild(el('i','',r[1]));u.appendChild(l);});f.appendChild(u);}
    return f;
  }
  function parts(node){ /* 갈래가 있는 과정과 그 갈래면 세 갈래가 놓인 자리를 돌려준다 */
    var m=MORE[nameOf(node)];if(!('part' in node.dataset||m&&'part' in m[0].dataset))return null;
    var g={left:1e9,top:1e9,right:-1e9,bottom:-1e9};map.querySelectorAll('.fm-n.part :is(img, b), .fm-n > [href="/s002/"] > *').forEach(function(e){var q=e.getBoundingClientRect();if(!q.width)return;g.left=Math.min(g.left,q.left);g.top=Math.min(g.top,q.top);g.right=Math.max(g.right,q.right);g.bottom=Math.max(g.bottom,q.bottom);});return g;
  }
  function wide(node,r){var g=parts(node);if(g){r.top=Math.min(r.top,g.top);r.bottom=Math.max(r.bottom,g.bottom);}return r;} /* 카드가 세 갈래를 가리지 않게 */
  function box(node){ /* 아이콘과 이름을 함께 감싼 자리 */
    var r={left:1e9,top:1e9,right:-1e9,bottom:-1e9};
    node.querySelectorAll(':scope > :not(.fm-more) :is(img,b)').forEach(function(e){var q=e.getBoundingClientRect();if(!q.width)return;r.left=Math.min(r.left,q.left);r.top=Math.min(r.top,q.top);r.right=Math.max(r.right,q.right);r.bottom=Math.max(r.bottom,q.bottom);});
    return wide(node,r);
  }
  function still(node){ /* 아이콘이 커지는 움직임과 상관없이 늘 같은 자리를 얻는다 */
    var p=node.getBoundingClientRect(),z=parseFloat(node.style.getPropertyValue('--z'))*map.getBoundingClientRect().width/1024,q=node.querySelector('b').getBoundingClientRect();
    return {left:Math.min(p.left,q.left),top:Math.min(p.top,q.top),right:Math.max(p.left+z,q.right),bottom:Math.max(p.top+z,q.bottom)};
  }
  function far(node,x){var p=parts(node);if(p)return p.right;var g=node.querySelector('.fm-more');return g?Math.max(x,g.getBoundingClientRect().right):x;} /* 묶음까지의 오른쪽 끝 */
  function put(r,x,y,side){
    var h=home.getBoundingClientRect(),cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2,t=tip.offsetHeight;
    tip.dataset.side=side;tip.style.setProperty('--tx',cx-x+'px');tip.style.setProperty('--tyy',cy-y+'px');
    tip.style.setProperty('--ty',side==='below'?'0px':side==='above'?t+'px':cy-y+'px');tip.style.setProperty('--from',side==='above'?'-10px':side==='below'?'10px':'0px');
    tip.style.left=x-h.left+'px';tip.style.top=y-h.top+'px';
  }
  /* 메인 페이지: 보이는 화면 안에서 아이콘 아래, 위, 옆 차례로 자리를 찾는다 */
  function placeHome(node){
    var r=box(node),h=home.getBoundingClientRect(),w=tip.offsetWidth,t=tip.offsetHeight,g=16,vh=document.documentElement.clientHeight;
    var c=(r.left+r.right)/2,mid=(r.top+r.bottom)/2,x=Math.max(h.left,Math.min(c-w/2,h.right-w)),y,side;
    if(r.bottom+g+t<=vh-8){y=r.bottom+g;side='below';}
    else if(r.top-g-t>=8){y=r.top-g-t;side='above';}
    else{y=Math.max(8,Math.min(mid-t/2,vh-8-t));side=far(node,r.right)+g+w<=h.right?'right':'left';x=side==='right'?far(node,r.right)+g:r.left-g-w;}
    put(r,x,y,side);
  }
  /* 소개 페이지: 맵 안에서 다른 아이콘을 가장 적게 가리는 자리를 고른다. 자기 아이콘과 이름은 가리지 않는다 */
  function placeIntro(node){
    var h=home.getBoundingClientRect(),m=map.getBoundingClientRect();
    tip.style.width=node===HERE?Math.max(286,Math.min(330,Math.floor(330*m.width/1024)))+'px':''; /* 맵이 줄면 카드도 조금 좁아진다 */
    var r=wide(node,still(node)),w=tip.offsetWidth,t=tip.offsetHeight,g=16,best=null,x,y;
    var L=m.left,R=Math.min(m.right,h.right),T=m.top,B=m.bottom,cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2,own=link(node).split('#')[0];
    var others=[].filter.call(map.querySelectorAll('.fm-n'),function(n){return n!==node;}).map(function(n){
      var b=still(n);b.right=far(n,b.right);b.k=own&&link(n).split('#')[0]===own?6:n.style.getPropertyValue('--z')==='54px'?3:1;return b;});
    function look(side,x,y){
      var q={left:x,top:y,right:x+w,bottom:y+t};if(x<L-1||q.right>R+1||y<T-10||q.bottom>B+64)return;
      var s=(side==='below'?0:.1)+Math.max(0,q.bottom-B)/9;
      others.forEach(function(o){if(q.left<o.right&&q.right>o.left&&q.top<o.bottom&&q.bottom>o.top)s+=o.k;});
      s+=(side==='below'||side==='above'?Math.abs(x+w/2-cx):Math.abs(y+t/2-cy))/2000;
      if(!best||s<best.s)best={s:s,x:x,y:y,side:side};
    }
    for(x=L;x<=R-w+.5;x+=4)if(cx>x+26&&cx<x+w-26){look('below',x,r.bottom+g);look('above',x,r.top-g-t);}
    for(y=T-8;y<=B+64-t;y+=4)if(cy>y+26&&cy<y+t-26){look('right',far(node,r.right)+g,y);look('left',r.left-g-w,y);}
    if(!best){x=Math.max(L,Math.min(cx-w/2,R-w));best=r.bottom+g+t<=B+64?{x:x,y:r.bottom+g,side:'below'}:{x:x,y:r.top-g-t,side:'above'};}
    if(node===HERE)home.style.paddingBottom=Math.max(0,Math.ceil(best.y+t-B))+'px';
    put(r,best.x,best.y,best.side);
  }
  function place(node){if(!home.offsetWidth||!map.offsetWidth)return;(HERE?placeIntro:placeHome)(node);}
  function show(node){
    clearTimeout(timer);if(now===node)return;hide();var C=card(node);if(!C)return;now=node;node.classList.add('on');
    tip.classList.toggle('pin',node===HERE);tip.classList.toggle('has-more',!!MORE[nameOf(node)]&&!parts(node));tip.replaceChildren(C);tip.hidden=false;place(node);
    var a=node.querySelector(':scope > a');if(a)a.setAttribute('aria-describedby','flow-tip');
  }
  function hide(){clearTimeout(timer);if(!now)return;var a=now.querySelector(':scope > a');if(a)a.removeAttribute('aria-describedby');now.classList.remove('on');now=null;tip.hidden=true;}
  function back(){away=false;if(HERE)show(HERE);else hide();}
  function later(f,ms){clearTimeout(timer);timer=setTimeout(f,ms);}
  map.addEventListener('pointerover',function(e){
    if(e.pointerType!=='mouse')return; /* 손가락과 펜에서는 뜨지 않고 바로 이동 */
    var n=e.target.closest('.fm-n');
    if(!n||e.target===n||e.target.closest('.fm-more')){if(HERE?away:now)later(hide,tip.classList.contains('has-more')?260:90);else clearTimeout(timer);return;}
    if(n===now)clearTimeout(timer);else if(now&&now!==HERE){away=n!==HERE;show(n);}else later(function(){away=n!==HERE;show(n);},110);
  },on);
  /* 소개 페이지에서는 맵 밖으로 나가면 지금 과정의 카드로 돌아온다 */
  map.addEventListener('pointerleave',function(e){if(e.relatedTarget&&tip.contains(e.relatedTarget)&&HERE)return;later(back,HERE||tip.classList.contains('has-more')?260:90);},on);
  /* 말풍선 안의 작은 아이콘을 누를 수 있게, 마우스가 말풍선에 있는 동안은 닫지 않는다 */
  tip.addEventListener('pointerenter',function(){clearTimeout(timer);},on);
  if(!HERE)tip.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')later(back,150);},on);
  /* 손가락으로 묶음을 누르면 이름이 있는 카드가 열리고, 다른 곳을 누르면 닫힌다. 마우스로는 바로 그 강의로 간다 */
  var by='mouse';map.addEventListener('pointerdown',function(e){by=e.pointerType;},on);
  map.addEventListener('click',function(e){
    var g=e.target.closest('.fm-more');if(!g||by==='mouse'||!e.detail)return;var n=g.closest('.fm-n');e.preventDefault();clearTimeout(timer);away=!!HERE&&n!==HERE;show(n);
  },on);
  document.addEventListener('pointerdown',function(e){if(now&&e.pointerType!=='mouse'&&!tip.contains(e.target)&&!e.target.closest('.fm-more'))back();},on);
  map.addEventListener('focusin',function(e){var n=e.target.closest('.fm-n');if(n&&!e.target.closest('.fm-more')&&e.target.matches(':focus-visible'))show(n);},on);
  map.addEventListener('focusout',function(e){if(!tip.contains(e.relatedTarget))back();},on);
  tip.addEventListener('focusout',function(e){if(!tip.contains(e.relatedTarget))back();},on);
  addEventListener('keydown',function(e){if(e.key==='Escape')hide();},on);
  if(!HERE){addEventListener('scroll',hide,soft);addEventListener('resize',hide,on);return;}
  tip.addEventListener('pointerleave',function(){if(away)later(back,200);},on);
  tip.addEventListener('click',function(e){if(!e.target.closest('a'))hide();},on); /* 카드를 누르면 접혀서 가려진 아이콘을 누를 수 있다 */
  addEventListener('resize',function(){if(now)place(now);},on);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(now)place(now);});
  back();
}

/* 페이지는 맵이 들어갈 자리에서 flowMap(document.currentScript)를 부른다 */
var spots=window.flowSpots=window.flowSpots||[];
spots.forEach(function(s){if(s.flowClear)s.flowClear();s.flowClear=null;draw(s);});
window.flowMap=function(spot){spots.push(spot);draw(spot);};

/* 이 파일을 새로 올린 뒤 10분까지는 브라우저가 저장해 둔 옛 파일을 쓸 수 있다. 저장된 것과 서버의 것을 견주어 다르면 새 맵으로 다시 그린다 */
var me=document.currentScript&&document.currentScript.src;
if(me&&window.fetch)addEventListener('load',function(){
  function get(how){return fetch(me,{cache:how}).then(function(r){return r.ok?r.text():'';});}
  get('force-cache').then(function(old){return get('no-cache').then(function(text){
    if(!old||!text||old===text)return;
    var s=document.createElement('script');s.textContent=text;document.head.append(s);s.remove();
  });}).catch(function(){});
});
})();
