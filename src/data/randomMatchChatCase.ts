import type { Text } from "@/lib/i18n";

// Sources (private project repo, main at caf116e, and the project notes):
// - constants: common/protocol.h, server/server.c, client/conv.c, client/round_vote_p2p.c, games/*.c
// - tests: test/ re-run on caf116e (p2p stage, MVP integration, server lost, unit tests);
//   server scenarios, bot runs, fault injection and the two-VM run from the project test records
// - contributions: commit history, PR descriptions and progress records

export const repoUrl = "https://github.com/random-match-chat/random-match-chat";

export const title: Text = {
  zh: "隨機配對聊天器：P2P 連線與斷線處理",
  en: "Random Match Chat: P2P Connections and Disconnect Handling",
};

export const summary: Text = {
  zh: "網路程式設計概論課程期末專題（三人一組），以 C 語言與 TCP socket 實作的終端機程式。Server 依興趣標籤將使用者一對一配對，配對後兩個 client 直接連線，聊天、遊戲與限時回合都不經過 server。",
  en: "Final project for Introduction to Network Programming, built by a team of three. It is a terminal program written in C on TCP sockets. The server pairs users one-to-one by interest tags. The two clients then connect directly, and chat, games and timed rounds do not pass through the server.",
};

export const tech = ["C", "TCP Sockets", "POSIX Threads", "select", "P2P", "OpenSSL SHA-256", "ThreadSanitizer"];

export const purpose: Text[] = [
  {
    zh: "依興趣標籤將兩位陌生使用者一對一配對，並提供即時聊天、三種小遊戲，以及限時回合與續聊表態。",
    en: "Pair two strangers by interest tags and provide live chat, three games, and timed rounds in which both sides vote on whether to continue.",
  },
  {
    zh: "Server 只負責協調，對話狀態由兩個 client 各自維護。專題重點為多執行緒 server 的同步、兩端狀態的一致性，以及連線失敗與斷線的處理。",
    en: "The server only coordinates, and each client keeps its own conversation state. The project focuses on synchronization in a multithreaded server, consistency between the two clients, and handling of failed and lost connections.",
  },
];

export const architecture: { label: Text; value: Text }[] = [
  {
    label: "Server",
    value: {
      zh: "每個 client 一個 thread，另有一個計時 thread。負責登入、配對、發送 token 與裁決連線結果，不接觸聊天與遊戲內容。上限 1,024 人，每個 thread 的 stack 為 256 KB。",
      en: "One thread per client plus a timer thread. It handles login, matching, token issue and the ruling on connection results, and never sees chat or game content. The limit is 1,024 users, with a 256 KB stack per thread.",
    },
  },
  {
    label: { zh: "Client 網路核心", en: "Client network core" },
    value: {
      zh: "以單一 thread 的 select 迴圈同時處理鍵盤、server 連線、監聽 socket 與 P2P 連線。每個 client 都可主動連線，也可等待對方連入。",
      en: "A single-threaded select loop handles the keyboard, the server connection, the listening socket and the P2P connection. Every client can either connect out or accept a connection.",
    },
  },
  {
    label: { zh: "Client 對話層", en: "Client conversation layer" },
    value: {
      zh: "處理指令、聊天顯示與限時回合，不直接操作 socket，可用假的傳送函式單獨測試。",
      en: "Handles commands, chat display and timed rounds. It does not touch sockets directly, so it can be tested alone with a stubbed send function.",
    },
  },
  {
    label: { zh: "遊戲框架", en: "Game framework" },
    value: {
      zh: "統一處理邀請、逾時、中止與結束，猜拳、四子棋與拔河各自實作同一組介面。",
      en: "Handles invitations, timeouts, aborts and endings in one place. Rock-paper-scissors, Connect Four and tug of war each implement the same interface.",
    },
  },
];

export const protocolIntro: Text = {
  zh: "訊息為以換行結尾的文字行，每行上限 512 bytes。連線建立最多嘗試兩輪，流程如下。",
  en: "Messages are text lines ending in a newline, at most 512 bytes each. A connection is attempted in at most two rounds, as follows.",
};

export const flow: { message: string; route: Text; body: Text }[] = [
  {
    message: "LOGIN, TAGS",
    route: { zh: "Client → Server", en: "Client → Server" },
    body: {
      zh: "登入並回報自己的監聽 port，送出 1 至 5 個標籤後進入等待。",
      en: "Log in, report the listening port, then send one to five tags and start waiting.",
    },
  },
  {
    message: "MATCH",
    route: { zh: "Server → 雙方", en: "Server → both" },
    body: {
      zh: "通知對方位址、一次性 token 與角色：等待較久的一方主動連線，另一方等待連入。",
      en: "Gives the peer address, a one-time token and a role. The client that has waited longer connects, and the other listens.",
    },
  },
  {
    message: "HELLO, HELLO_ACK",
    route: { zh: "Client ↔ Client", en: "Client ↔ Client" },
    body: {
      zh: "主動方以 token 與輪次證明身分，不符的連線會被關閉。",
      en: "The connecting client proves its identity with the token and round number. Connections that do not match are closed.",
    },
  },
  {
    message: "CONN_RESULT",
    route: { zh: "雙方 → Server", en: "Both → Server" },
    body: {
      zh: "各自回報這一輪的連線結果，由 server 統一裁決。",
      en: "Each client reports the result of the round, and the server makes a single ruling.",
    },
  },
  {
    message: "CONNECTED",
    route: { zh: "Server → 雙方", en: "Server → both" },
    body: {
      zh: "兩端都成功時進入對話，之後的聊天、遊戲與回合訊息只走 P2P 連線。",
      en: "If both succeeded, the conversation starts. Chat, game and round messages then use only the P2P connection.",
    },
  },
  {
    message: "SWAP, ABORT",
    route: { zh: "Server → 雙方", en: "Server → both" },
    body: {
      zh: "第一輪失敗時交換角色再試一次；第二輪仍失敗則放棄，雙方回到等待。",
      en: "If the first round fails, the roles are swapped for one more try. If the second also fails, the match is dropped and both return to waiting.",
    },
  },
];

export const decisions: { title: Text; body: Text }[] = [
  {
    title: { zh: "聊天由 server 轉送改為 P2P", en: "From server relay to P2P" },
    body: {
      zh: "原設計由 server 轉送訊息，對話狀態集中在 server。改為直連後，server 不接觸對話內容，對話中 server 斷線也能繼續聊天；代價是兩個 client 必須自行維持狀態一致。",
      en: "The original design relayed messages through the server, which held all conversation state. With direct connections, the server never sees the conversation and a chat can continue if the server goes down. The cost is that the two clients must keep their own state consistent.",
    },
  },
  {
    title: { zh: "連線結果由 server 裁決", en: "Connection results ruled by the server" },
    body: {
      zh: "兩端可能對同一次連線得出不同結論，例如一端已逾時、另一端剛接受連線。由 server 收集兩端回報後裁決，訊息帶輪次，過期的回報直接丟棄。",
      en: "The two sides can disagree about the same attempt, for example when one has timed out just as the other accepts. The server collects both reports and rules on them. Messages carry a round number, so late reports are discarded.",
    },
  },
  {
    title: { zh: "猜拳採用 commit-reveal", en: "Commit-reveal for rock-paper-scissors" },
    body: {
      zh: "沒有 server 當裁判時，後出拳的一方可能先看到對方的選擇。雙方先交換 SHA-256 雜湊，收到對方的雜湊後才公開出拳與 16 bytes 隨機值。雜湊輸入包含角色，避免對方直接複製。",
      en: "Without a server as referee, the second player could see the first move before choosing. Both sides first exchange SHA-256 hashes, then reveal the move and a 16-byte random value only after receiving the other hash. The hash input includes the player's role, so a copied hash fails verification.",
    },
  },
  {
    title: { zh: "兩層斷線偵測", en: "Two layers of disconnect detection" },
    body: {
      zh: "Client 與 server 之間每 2 秒送出 PING，6 秒沒有資料即判定斷線，可偵測程式停住但系統仍回應的情況。P2P 連線不經過 server，另以 TCP keepalive 偵測。兩者的時間關係以編譯期檢查固定。",
      en: "Each client sends the server a PING every 2 seconds, and 6 seconds without data counts as a disconnect. This catches a frozen process whose system still responds. The P2P connection does not pass through the server, so it uses TCP keepalive. Compile-time checks fix the timing relationship between the two.",
    },
  },
  {
    title: { zh: "等待過久時放寬配對條件", en: "Relaxed matching after a long wait" },
    body: {
      zh: "配對原則上需要至少一個共同標籤。等待超過 60 秒後取消此限制，避免沒有共同標籤的使用者一直無法配對。剛結束對話的兩人 30 秒內不會再次配對。",
      en: "A match normally needs at least one shared tag. After 60 seconds of waiting this requirement is dropped, so users without a shared tag are not left waiting indefinitely. Two users who have just finished a conversation are not paired again for 30 seconds.",
    },
  },
];

export const testMethod: Text[] = [
  {
    zh: "測試分為三層：各模組的單元測試、以模擬 client 或模擬 server 進行的單端測試，以及真實 server 與 client 的整合測試。",
    en: "Testing has three layers: unit tests for each module, single-sided tests against simulated clients or a simulated server, and integration tests with the real server and clients.",
  },
  {
    zh: "Server 另以 ThreadSanitizer 檢查 data race；斷線情境以 iptables 丟棄封包及暫停程式的方式手動注入。",
    en: "The server was also checked for data races with ThreadSanitizer. Disconnects were injected by hand, by dropping packets with iptables and by freezing processes.",
  },
];

export const testRows: { label: Text; value: Text }[] = [
  {
    label: { zh: "連線階段", en: "Connection stage" },
    value: { zh: "30／30 通過（模擬 server 與真實 client）", en: "30/30 passed (simulated server, real clients)" },
  },
  {
    label: { zh: "基本功能整合", en: "Core integration" },
    value: { zh: "12／12 通過（真實 server 與 client）", en: "12/12 passed (real server and clients)" },
  },
  {
    label: { zh: "Server 斷線", en: "Server loss" },
    value: { zh: "10／10 通過，對話中斷線時聊天可繼續", en: "10/10 passed; an ongoing chat continues" },
  },
  {
    label: { zh: "單元測試檢查", en: "Unit test checks" },
    value: {
      zh: "遊戲框架 272、猜拳 216、配對 194、對話掛鉤 47，皆無失敗",
      en: "Game framework 272, rock-paper-scissors 216, matching 194, conversation hooks 47, with no failures",
    },
  },
  {
    label: { zh: "Data race 檢查", en: "Data race check" },
    value: { zh: "六個 server 情境，ThreadSanitizer 0 警告", en: "Six server scenarios, 0 ThreadSanitizer warnings" },
  },
  {
    label: { zh: "大量連線", en: "Concurrent load" },
    value: {
      zh: "400 個 bot 在單機執行 10 秒後全部正常結束，server 無殘留使用者或配對",
      en: "400 bots on one machine ran for 10 seconds and exited cleanly, leaving no users or matches on the server",
    },
  },
  {
    label: { zh: "P2P 無聲斷網", en: "Silent P2P loss" },
    value: { zh: "只丟棄 P2P 封包時，兩端約 10 至 11 秒後偵測到", en: "With only P2P packets dropped, both sides detected it after about 10 to 11 seconds" },
  },
  {
    label: { zh: "跨機器", en: "Across machines" },
    value: {
      zh: "同一台主機上的兩個虛擬機，配對、聊天、三個遊戲與斷線情境皆正常",
      en: "Two virtual machines on one host: matching, chat, all three games and the disconnect cases worked",
    },
  },
];

export const testNote: Text = {
  zh: "連線壓力測試與 bot 測試各有少數項目曾偶發失敗，調查後判斷為測試腳本的時序問題；其中部分原因為推論，未完全驗證。",
  en: "A few items in the connection stress test and the bot tests failed intermittently. Investigation pointed to timing in the test scripts, though part of that explanation is inferred and not fully verified.",
};

export const issues: { title: Text; problem: Text; solution: Text }[] = [
  {
    title: { zh: "同一使用者的訊息順序錯亂", en: "Messages to one user out of order" },
    problem: {
      zh: "300 個模擬 client 的壓力測試中，有 client 先收到新的配對，之後才收到前一次的放棄通知。多個 thread 在釋放鎖之後各自寫出，順序沒有保證。",
      en: "In a stress test with 300 simulated clients, a client received a new match before the abort notice for the previous one. Several threads wrote after releasing the lock, so the order was not guaranteed.",
    },
    solution: {
      zh: "每位使用者設一個送出佇列，在持有鎖、做出決定的當下放入訊息，釋放鎖後再依序寫出。",
      en: "Each user has an outgoing queue. A message is queued while the lock is held, at the moment of the decision, and written in order after the lock is released.",
    },
  },
  {
    title: { zh: "慢速 client 的斷線時間過長", en: "Slow clients disconnected too late" },
    problem: {
      zh: "不讀取資料的 client 應在約 3 秒後斷線，實測為 6.4 秒。原因為部分寫出後重新計時，且寫出失敗後仍繼續處理已收到的資料。",
      en: "A client that stops reading should be dropped after about 3 seconds, but it took 6.4. The timer restarted after a partial write, and data already received was still processed after a write had failed.",
    },
    solution: {
      zh: "改為限制整則訊息的總寫出時間，並在失敗後立即停止處理。修正後為 3.2 秒。",
      en: "The total time for writing a message is now limited, and processing stops as soon as a write fails. The time fell to 3.2 seconds.",
    },
  },
  {
    title: { zh: "無法偵測無聲斷網", en: "Silent network loss not detected" },
    problem: {
      zh: "早期版本只能偵測對方關閉連線。丟棄 P2P 封包超過 3 分鐘後，兩端仍未顯示中斷。",
      en: "The early version could only detect a closed connection. With P2P packets dropped for more than 3 minutes, neither side reported a disconnect.",
    },
    solution: {
      zh: "加入 heartbeat 與 TCP keepalive，並能區分「對方已離線」與「連線中斷」。",
      en: "Heartbeat and TCP keepalive were added. The client can also distinguish a peer that went offline from a lost connection.",
    },
  },
  {
    title: { zh: "合併後四子棋未連結進執行檔", en: "Connect Four missing after a merge" },
    problem: {
      zh: "兩個分支合併時沒有衝突，編譯也成功，但連結到的是預留的空實作，四子棋無法進行。",
      en: "Two branches merged without conflicts and the build succeeded, but the linker used a placeholder, so Connect Four could not run.",
    },
    solution: {
      zh: "檢查執行檔的符號後找到原因，補回目的檔並移除預留實作，再重新執行測試。",
      en: "The cause was found by inspecting the symbols in the executable. The object files were restored, the placeholder was removed and the tests were run again.",
    },
  },
];

export const roles: { who: Text; items: Text[] }[] = [
  {
    who: { zh: "陳詠歆", en: "Sydney Chen" },
    items: [
      { zh: "架構、通訊協定與 server 設計的決定（與 AI 討論後定案）", en: "Decisions on the architecture, protocol and server design, settled after discussion with AI" },
      { zh: "Server 的審查、編譯與測試，以及後續的 heartbeat 與放寬配對功能", en: "Review, build and testing of the server, and its later heartbeat and relaxed matching features" },
      { zh: "遊戲框架、猜拳，以及對話層與遊戲框架的串接", en: "Game framework, rock-paper-scissors, and the link between the conversation layer and the framework" },
      { zh: "Client 的 heartbeat、P2P keepalive 與 server 斷線後繼續對話", en: "Client heartbeat, P2P keepalive, and continuing a chat after the server is lost" },
      { zh: "Pull request 審查、分支整合與手動斷線測試", en: "Pull request review, branch integration and manual disconnect tests" },
    ],
  },
  {
    who: { zh: "組員 A", en: "Teammate A" },
    items: [
      { zh: "Client 網路核心：連線建立、身分驗證、角色交換與終端機模式", en: "Client network core: connection setup, identity check, role swap and terminal modes" },
      { zh: "拔河遊戲", en: "Tug of war" },
      { zh: "壓力測試用 bot 與啟動工具", en: "Stress-test bot and launcher" },
      { zh: "連線階段、整合、拔河與 bot 的測試", en: "Tests for the connection stage, integration, tug of war and the bot" },
    ],
  },
  {
    who: { zh: "組員 B", en: "Teammate B" },
    items: [
      { zh: "配對選擇邏輯與行緩衝", en: "Match selection logic and line buffering" },
      { zh: "Client 對話層：指令與聊天顯示", en: "Client conversation layer: commands and chat display" },
      { zh: "四子棋遊戲", en: "Connect Four" },
      { zh: "限時回合與續聊表態，以及對應測試", en: "Timed rounds and the vote to continue, with their tests" },
    ],
  },
  {
    who: { zh: "AI 協助（Claude，本人負責部分）", en: "AI assistance (Claude, for Sydney's part)" },
    items: [
      { zh: "起草 server 初版、通訊協定與各模組的介面定義", en: "Drafted the first version of the server, the protocol definitions and the module interfaces" },
      { zh: "撰寫 server 壓力測試腳本，以及遊戲框架、猜拳、配對、對話掛鉤與 server 斷線的測試", en: "Wrote the server stress scripts and the tests for the game framework, rock-paper-scissors, matching, conversation hooks and server loss" },
      { zh: "逐段檢查本人撰寫的程式並指出錯誤", en: "Checked Sydney's code section by section and pointed out errors" },
      { zh: "設計方案的討論，以及文件與審查意見的草稿", en: "Discussed design options and drafted documents and review comments" },
    ],
  },
];

export const limits: Text[] = [
  {
    zh: "只支援 IPv4，未實作 NAT 打洞或訊息轉送。兩個方向都無法直連時，該次配對會放棄。",
    en: "Only IPv4 is supported, with no NAT hole punching or relay. If neither direction can connect, the match is dropped.",
  },
  {
    zh: "訊息以明文傳輸，未加密。",
    en: "Messages are sent in plain text without encryption.",
  },
  {
    zh: "尚未在實體區域網路或三台以上的機器測試。",
    en: "The program has not been tested on a physical local network or with three or more machines.",
  },
  {
    zh: "大量連線測試只在單機進行，且 bot 不會參與回合表態，因此該情況下的表態行為未驗證。",
    en: "Load tests ran on one machine only. The bots do not vote at the end of a round, so voting under load is unverified.",
  },
  {
    zh: "四子棋由兩端各自判斷勝負，沒有交叉比對結果。",
    en: "In Connect Four each side determines the result on its own, with no cross-check.",
  },
  {
    zh: "已放寬條件的使用者可能先配走新加入者，即使新加入者與其他人有共同標籤。",
    en: "A user with relaxed matching may be paired with a newcomer first, even if the newcomer shares tags with someone else.",
  },
];
