// ===== 宮前さんの設定 =====
// このファイルの名前を「farm-config.js」に変えて、宮前さんの index.html と同じ場所（GitHub）に置きます。
// 「ここに入れる」と書いてあるところだけ書きかえてください。ほかの細かい設定は、ツールの初期設定の画面で入れます。
window.FARM_CONFIG = {
  farmId: 'miyamae',
  newUI: true,   // 小原農場・長島牧場と同じ新しい画面
  // noSetupPrompt は入れない（最初に開いたとき初期設定を出すため）
  // Firebase のつなぎ先：Firebaseの「プロジェクトの設定」→「マイアプリ」の firebaseConfig の中身を貼る
  firebase: {
    apiKey: "AIzaSyB8fm5vlD_bArsVhscinyekKZnGSWTFauw",
    authDomain: "miyamae-breeding.firebaseapp.com",
    databaseURL: "https://miyamae-breeding-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "miyamae-breeding",
    storageBucket: "miyamae-breeding.firebasestorage.app",
    messagingSenderId: "996966157558",
    appId: "1:996966157558:web:d2996d3f060cf30fb7f0d7"
  },
  dataPath: 'data/farm',   // このままでよい（ルールと合わせてある）
  vetPath: 'vet/farm',     // このままでよい
  // 農場の情報（証明書・印刷物に出ます）
  farm: {
    name: '〇〇農場',
    owner: '',                          // 氏名も初期設定で入れてよい（ここに書くとGitHubで見える）。肥育成績の「生産者」と同じ書き方。例：宮前〇〇）
    ownerSpaced: '',                    // 証明書に書く氏名（姓と名のあいだは全角スペース。例：宮前　〇〇）
    // 住所・郵便番号はここに書かない（GitHubは誰でも見られるため）。ツールの初期設定の画面で入れる
    zip: '',
    address: '',
    addressShort: '',
    addressCounty: '',
    addressArea: '',
    vetName: '',                        // 自分で授精するなら本人の名前
    vetNameSpaced: '',
    vetRegNo: '',
    license: '',
    clinicName: '',
    aiStationName: '',
    aiStationNo: ''                     // 家畜人工授精所を開いていればその番号（初期設定でも入れられる）
  },
  startTab: 'home',
  // 妊鑑の日（妊娠日数。ETは移植日の7日前から数える）。初期設定で変えられる
  preg: { ai: [45], et: [45, 60] },
  etRateExclude: [],
  excludeEmbryoYear: ''
};
