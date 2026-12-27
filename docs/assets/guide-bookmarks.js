// Older public bookmarks point to the guide that used to live here.
// Pass only known article names. Never forward query strings or private invite fragments.
(() => {
  const topic = location.hash.slice(1);
  if (!topic) return;
  const topics = new Set(`
    overview overview-title release-status common-tasks example-season activities
    activities-heading activities-log-a-session activities-round-robin activities-ladder
    activities-tournament activities-practice-log game-session-season activities-one-game-outing
    activities-several-outings four-friends four-heading four-friends-set-up-a-doubles-rotation
    four-friends-check-the-three-matchups four-friends-save-the-first-result
    four-friends-keep-the-thread-for-next-week access access-heading
    access-starting-or-joining-a-group access-start-a-group access-join-a-group
    access-choose-what-an-invite-allows access-owner access-scorekeeper access-read-only-viewer
    activity-chat app-appearance home-screen install-heading home-screen-iphone-or-ipad
    home-screen-android setup setup-heading setup-singles setup-rotating-partners
    setup-fixed-teams setup-partner-schedule session-guests rules rules-heading finish-modes
    valid-finals rules-singles-defaults rules-rotating-doubles-defaults club-formats
    club-formats-heading club-formats-rotating-partners club-formats-fixed-teams
    club-formats-singles club-formats-full-shortened-or-pooled-round-robin timed-finals
    flight-blocks club-formats-read-a-players-event-recap club-formats-who-moves-on-a-ladder
    club-formats-win-up-lose-down club-formats-win-up-top-court-falls
    club-formats-one-playing-court club-formats-a-waiting-list
    club-formats-why-do-clubs-describe-humpty-dumpty-differently tournament tournament-heading
    tournament-two-pools-of-four-teams tournament-finish-pool-play
    tournament-resolve-qualifying-ties tournament-check-the-crossed-semifinals
    tournament-play-the-medal-games tournament-withdrawal
    tournament-direct-seeded-singles-and-byes tournament-what-can-a-score-correction-change
    club-board board-heading club-board-check-people-in-before-the-draw
    club-board-find-a-court-or-player club-board-record-each-actual-final
    club-board-review-before-sending-players-to-a-new-ladder-round
    club-board-close-the-event-and-read-it-back
    club-board-what-if-someone-corrects-a-result-or-changes-the-board courtside courtside-heading
    courtside-open-the-court courtside-enter-both-scores courtside-choose-live-or-final
    courtside-close-the-night match-settings correct-score results results-heading
    results-who-leads-the-season results-what-happened-tonight results-when-did-the-lead-move
    results-which-partners-play-best-together results-did-the-opposition-differ
    results-interpret-a-result results-compare-a-pairing results-check-appearances
    results-compare-repeated-opponents lantern lantern-heading lantern-session-11-the-last-game
    lantern-from-the-tie-to-the-finish practice-log practice-heading
    practice-log-record-what-you-observed practice-log-keep-the-measure-consistent
    practice-log-compare-the-same-drill share share-heading play-language terms-heading
    play-language-thread play-language-season play-language-session play-language-event
    play-language-round play-language-wave play-language-flight-and-block
    play-language-seed-and-bye play-language-game play-language-court
    play-language-a-standings-driven-alternative play-language-swiss-or-standings-driven-draw help
    help-heading help-the-invite-asks-for-another-code-or-the-link-stopped-working
    help-thread-invite help-a-court-is-waiting-or-the-app-rejects-a-final
    help-i-lost-the-connection-while-recording-a-score
    help-how-can-i-use-these-views-by-keyboard-or-on-a-small-screen licensing licensing-heading
    right-rail rail-nav close-search query
  `.trim().split(/\s+/));
  if (!topics.has(topic)) return;
  const current = topic === "play-language-wave" ? "play-language-round"
    : topic === "licensing-heading" ? "licensing" : topic;
  location.replace("https://hypha.lol/guide/#" + current);
})();
