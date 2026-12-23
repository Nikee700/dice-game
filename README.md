<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>🎲 Кости на деньги — тапай и зарабатывай</title>
<style>
  :root {
    --bg: radial-gradient(circle at 50% 0%, #2a2a4a 0%, #12121f 70%);
    --text: #fff;
    --muted: #888;
    --card: rgba(255,255,255,0.05);
    --card-border: rgba(255,255,255,0.1);
    --input-bg: rgba(0,0,0,0.3);
    --input-border: rgba(255,255,255,0.2);
  }
  body.light {
    --bg: radial-gradient(circle at 50% 0%, #eef2ff 0%, #c7d2fe 70%);
    --text: #1e1b4b;
    --muted: #4b5563;
    --card: rgba(255,255,255,0.7);
    --card-border: rgba(0,0,0,0.08);
    --input-bg: rgba(255,255,255,0.8);
    --input-border: rgba(0,0,0,0.15);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html, body { min-height: 100vh; width: 100%; }

  body {
    background: var(--bg);
    display: flex;
    flex-direction: column;
    align-items: center;
    font-family: 'Segoe UI', Arial, sans-serif;
    color: var(--text);
    padding: 24px 16px;
    user-select: none;
    transition: background 0.4s, color 0.4s;
  }

  h1 {
    font-size: clamp(32px, 5vw, 52px);
    margin-bottom: 6px;
    background: linear-gradient(90deg, #00d9ff, #a55eea, #ff6b9d);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; text-align: center;
  }
  .subtitle {
    color: var(--muted);
    font-size: clamp(14px, 1.8vw, 18px);
    margin-bottom: 20px;
    text-align: center;
  }

  /* --- Верхняя зона: балансы + ряд кнопок под ними --- */
  .top-zone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    margin-bottom: 22px;
    width: 100%;
    max-width: 1100px;
  }

  .balances-row {
    display: flex;
    gap: 14px;
    justify-content: center;
    flex-wrap: wrap;
    width: 100%;
  }
  .balance-card {
    background: var(--card); border: 1px solid var(--card-border);
    border-radius: 18px; padding: 12px 28px; text-align: center; min-width: 180px;
  }
  .balance-card .label {
    font-size: 12px; text-transform: uppercase; letter-spacing: 1px;
    color: var(--muted); margin-bottom: 4px;
  }
  .balance-card .value { font-size: clamp(24px, 3vw, 34px); font-weight: bold; color: #00d9ff; }
  .balance-card.enemy .value { color: #ff6b9d; }

  .buttons-row {
    display: flex;
    gap: 10px;
    justify-content: center;
    flex-wrap: wrap;
    width: 100%;
  }

  .top-btn {
    padding: 14px 24px; border-radius: 50px;
    border: 2px solid rgba(165, 94, 234, 0.5);
    background: rgba(165, 94, 234, 0.12);
    color: #a55eea; font-weight: bold; font-size: clamp(14px, 1.6vw, 18px);
    cursor: pointer; transition: all 0.15s;
    white-space: nowrap;
  }
  .top-btn:hover { background: rgba(165, 94, 234, 0.25); }
  .top-btn.shop { border-color: rgba(165,94,234,0.5); color: #a55eea; background: rgba(165,94,234,0.12); }
  .top-btn.settings { border-color: rgba(0,217,255,0.5); color: #00d9ff; background: rgba(0,217,255,0.1); }
  .top-btn.rooms { border-color: rgba(46,213,115,0.5); color: #2ed573; background: rgba(46,213,115,0.1); }
  .top-btn.history { border-color: rgba(255,211,42,0.5); color: #ffd32a; background: rgba(255,211,42,0.1); }
  .top-btn.earn { border-color: rgba(255,107,157,0.6); color: #ff6b9d; background: rgba(255,107,157,0.12); }

  .bet-panel {
    display: flex; flex-direction: column; align-items: center; gap: 10px;
    margin-bottom: 18px; width: 100%; max-width: 900px;
  }
  .bet-label { font-size: 14px; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }
  .bet-chips { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
  .chip {
    padding: 10px 22px; border-radius: 50px;
    border: 2px solid rgba(0, 217, 255, 0.4);
    background: rgba(0, 217, 255, 0.08);
    color: #00d9ff; font-weight: bold; font-size: 16px;
    cursor: pointer; transition: all 0.15s;
  }
  .chip:hover:not(:disabled) { background: rgba(0, 217, 255, 0.2); }
  .chip.active { background: #00d9ff; color: #12121f; border-color: #00d9ff; }
  .chip:disabled { opacity: 0.35; cursor: not-allowed; }

  .custom-bet { display: flex; gap: 10px; align-items: center; }
  .custom-bet input {
    width: 160px; padding: 10px 14px; border-radius: 12px;
    border: 1px solid var(--input-border);
    background: var(--input-bg); color: var(--text);
    font-size: 16px; outline: none; text-align: center;
  }
  .custom-bet input:focus { border-color: #00d9ff; }
  .custom-bet input:disabled { opacity: 0.4; }

  .dice-count-panel {
    display: flex; flex-direction: column; align-items: center; gap: 10px;
    margin-bottom: 20px; width: 100%; max-width: 900px;
  }
  .dice-count-chips { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }
  .count-chip {
    width: 56px; height: 56px; border-radius: 14px;
    border: 2px solid var(--card-border);
    background: var(--card); color: var(--text);
    font-weight: bold; font-size: 22px; cursor: pointer; transition: all 0.15s;
  }
  .count-chip:hover:not(:disabled) { background: rgba(255,255,255,0.12); }
  .count-chip.active { background: #a55eea; color: #fff; border-color: #a55eea; }
  .count-chip:disabled { opacity: 0.35; cursor: not-allowed; }

  .arena {
    display: flex; gap: 40px; align-items: flex-start; justify-content: center;
    margin-bottom: 20px; flex-wrap: wrap; width: 100%; max-width: 1100px;
  }
  .player-side {
    display: flex; flex-direction: column; align-items: center; gap: 12px;
    flex: 1; min-width: 260px;
  }
  .player-name {
    font-size: 16px; text-transform: uppercase; letter-spacing: 1px; color: var(--muted);
  }
  .player-name.you { color: #00d9ff; }
  .player-name.enemy { color: #ff6b9d; }

  .dice-row {
    display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;
    min-height: 110px; align-items: center;
  }

  .dice-scene { width: 76px; height: 76px; perspective: 420px; flex-shrink: 0; }
  .dice {
    width: 100%; height: 100%; position: relative; transform-style: preserve-3d;
    transition: transform 0.8s cubic-bezier(0.25, 0.1, 0.25, 1);
    transform: rotateX(-20deg) rotateY(30deg);
  }
  .face {
    position: absolute; width: 76px; height: 76px;
    background: var(--dice-face-bg, linear-gradient(145deg, #ffffff, #d8d8d8));
    border-radius: 12px; border: 2px solid var(--dice-face-border, #bbb);
    display: grid; grid-template: repeat(3, 1fr) / repeat(3, 1fr);
    padding: 8px; gap: 3px; box-shadow: inset 0 0 8px rgba(0,0,0,0.08);
  }
  .pip {
    width: 100%; height: 100%; border-radius: 50%;
    background: var(--dice-pip-color, radial-gradient(circle at 30% 30%, #444, #111));
    opacity: 0;
  }
  .pip.on { opacity: 1; }
  .face .pip:nth-child(1) { grid-area: 1 / 1; }
  .face .pip:nth-child(2) { grid-area: 1 / 2; }
  .face .pip:nth-child(3) { grid-area: 1 / 3; }
  .face .pip:nth-child(4) { grid-area: 2 / 1; }
  .face .pip:nth-child(5) { grid-area: 2 / 2; }
  .face .pip:nth-child(6) { grid-area: 2 / 3; }
  .face .pip:nth-child(7) { grid-area: 3 / 1; }
  .face .pip:nth-child(8) { grid-area: 3 / 2; }
  .face .pip:nth-child(9) { grid-area: 3 / 3; }

  .face.front  { transform: translateZ(38px); }
  .face.back   { transform: rotateY(180deg) translateZ(38px); }
  .face.right  { transform: rotateY(90deg) translateZ(38px); }
  .face.left   { transform: rotateY(-90deg) translateZ(38px); }
  .face.top    { transform: rotateX(90deg) translateZ(38px); }
  .face.bottom { transform: rotateX(-90deg) translateZ(38px); }

  .dice-value { font-size: 24px; font-weight: bold; min-height: 30px; color: var(--text); }
  .dice-value.you { color: #00d9ff; }
  .dice-value.enemy { color: #ff6b9d; }

  .vs { font-size: 32px; font-weight: bold; color: #555; align-self: center; margin-top: 50px; }

  .roll-btn {
    padding: 18px 60px; font-size: 24px; font-weight: bold;
    color: #12121f;
    background: linear-gradient(90deg, #00d9ff, #a55eea);
    border: none; border-radius: 50px; cursor: pointer;
    box-shadow: 0 8px 25px rgba(0, 217, 255, 0.4);
    transition: transform 0.15s, box-shadow 0.15s, opacity 0.2s;
    letter-spacing: 1px; margin-bottom: 16px;
  }
  .roll-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(0, 217, 255, 0.6);
  }
  .roll-btn:active:not(:disabled) { transform: translateY(1px); }
  .roll-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .result {
    font-size: 22px; min-height: 32px; text-align: center;
    margin-bottom: 16px; max-width: 700px;
  }
  .result.win { color: #2ed573; }
  .result.lose { color: #ff4757; }
  .result.tie { color: #ffd32a; }
  .result.pop { animation: pop 0.4s ease; }
  @keyframes pop {
    0% { transform: scale(0.7); opacity: 0; }
    60% { transform: scale(1.15); }
    100% { transform: scale(1); opacity: 1; }
  }

  .history-card {
    background: var(--card); border: 1px solid var(--card-border);
    border-radius: 16px; padding: 16px; width: 100%; max-width: 900px;
    margin-top: 10px; display: none;
  }
  .history-card.visible { display: block; }
  .history-card h3 {
    font-size: 14px; text-transform: uppercase; letter-spacing: 1px;
    color: var(--muted); margin-bottom: 12px;
  }
  .history-list { display: flex; gap: 8px; flex-wrap: wrap; min-height: 34px; }
  .history-item {
    padding: 6px 14px; border-radius: 10px; font-size: 15px;
    font-weight: bold; animation: pop 0.3s ease;
  }
  .history-item.win {
    background: rgba(46, 213, 115, 0.15);
    border: 1px solid rgba(46, 213, 115, 0.5); color: #2ed573;
  }
  .history-item.lose {
    background: rgba(255, 71, 87, 0.15);
    border: 1px solid rgba(255, 71, 87, 0.5); color: #ff4757;
  }
  .history-item.tie {
    background: rgba(255, 211, 42, 0.15);
    border: 1px solid rgba(255, 211, 42, 0.5); color: #ffd32a;
  }

  .overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.8);
    display: none; align-items: center; justify-content: center;
    z-index: 10; padding: 20px; overflow-y: auto;
  }
  .overlay.show { display: flex; }
  .modal {
    background: var(--card); border: 2px solid #a55eea;
    border-radius: 22px; padding: 30px; max-width: 700px; width: 100%;
    max-height: 90vh; overflow-y: auto;
    box-shadow: 0 0 40px rgba(165, 94, 234, 0.4); color: var(--text);
  }
  body.light .modal { background: #fff; }
  .modal h2 { color: #a55eea; font-size: 28px; margin-bottom: 10px; text-align: center; }
  .modal p { color: var(--muted); margin-bottom: 20px; text-align: center; font-size: 16px; }
  .modal button.close-btn {
    padding: 14px 36px; font-size: 18px; font-weight: bold;
    color: #12121f; background: linear-gradient(90deg, #00d9ff, #a55eea);
    border: none; border-radius: 50px; cursor: pointer;
    display: block; margin: 20px auto 0;
  }

  .shop-tabs { display: flex; gap: 8px; margin-bottom: 18px; flex-wrap: wrap; justify-content: center; }
  .shop-tab {
    padding: 10px 18px; border-radius: 50px;
    border: 1px solid var(--card-border); background: var(--card);
    color: var(--muted); font-weight: bold; font-size: 14px; cursor: pointer;
  }
  .shop-tab.active { background: #a55eea; color: #fff; border-color: #a55eea; }
  .shop-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px;
  }
  .shop-item {
    background: var(--card); border: 1px solid var(--card-border);
    border-radius: 14px; padding: 14px; text-align: center;
    display: flex; flex-direction: column; align-items: center; gap: 10px;
    transition: all 0.15s;
  }
  .shop-item:hover { border-color: rgba(165, 94, 234, 0.5); }
  .shop-item.owned { border-color: #2ed573; }
  .shop-item.equipped { border-color: #00d9ff; box-shadow: 0 0 15px rgba(0, 217, 255, 0.3); }
  .shop-preview {
    width: 70px; height: 70px; display: flex; align-items: center; justify-content: center;
    border-radius: 12px;
  }
  .shop-name { font-size: 15px; font-weight: bold; color: var(--text); text-align: center; }
  .shop-price { font-size: 15px; color: #ffd32a; font-weight: bold; }
  .shop-item button {
    padding: 8px 18px; border-radius: 10px; border: none;
    font-size: 14px; font-weight: bold; cursor: pointer;
    background: linear-gradient(90deg, #00d9ff, #a55eea); color: #12121f;
    transition: transform 0.15s;
  }
  .shop-item button:hover:not(:disabled) { transform: scale(1.05); }
  .shop-item button:disabled { opacity: 0.5; cursor: not-allowed; }
  .shop-item button.equipped-btn { background: #2ed573; color: #12121f; }
  .shop-item button.equipped-btn:disabled { opacity: 0.9; cursor: default; }

  .mini-dice {
    width: 52px; height: 52px; border-radius: 10px; border: 2px solid #bbb;
    display: grid; grid-template: repeat(3, 1fr) / repeat(3, 1fr);
    padding: 6px; gap: 2px;
    background: linear-gradient(145deg, #ffffff, #d8d8d8);
  }
  .mini-pip {
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, #444, #111);
    opacity: 0;
  }
  .mini-pip.on { opacity: 1; }
  .mini-bg { width: 70px; height: 70px; border-radius: 12px; border: 1px solid var(--card-border); }
  .mini-effect {
    font-size: 34px; width: 70px; height: 70px;
    display: flex; align-items: center; justify-content: center;
    background: var(--card); border-radius: 12px;
  }
  .mini-luck {
    font-size: 24px; font-weight: bold; color: #ffd32a;
    width: 70px; height: 70px; display: flex; align-items: center; justify-content: center;
    background: rgba(255, 211, 42, 0.1); border-radius: 12px;
    border: 1px solid rgba(255, 211, 42, 0.3);
  }
  .luck-info { text-align: center; color: var(--muted); font-size: 14px; margin-bottom: 14px; }
  .luck-info b { color: #ffd32a; }

  .settings-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 16px 0; border-bottom: 1px solid var(--card-border); font-size: 16px;
  }
  .settings-row:last-child { border-bottom: none; }
  .switch { position: relative; display: inline-block; width: 56px; height: 32px; }
  .switch input { opacity: 0; width: 0; height: 0; }
  .slider {
    position: absolute; cursor: pointer; inset: 0;
    background: rgba(255,255,255,0.1); border-radius: 32px; transition: 0.3s;
  }
  .slider:before {
    position: absolute; content: ""; height: 24px; width: 24px;
    left: 4px; bottom: 4px; background: #fff; border-radius: 50%; transition: 0.3s;
  }
  .switch input:checked + .slider { background: #00d9ff; }
  .switch input:checked + .slider:before { transform: translateX(24px); }

  .theme-buttons { display: flex; gap: 10px; }
  .theme-btn {
    padding: 8px 18px; border-radius: 12px; border: 1px solid var(--card-border);
    background: var(--card); color: var(--text); font-size: 15px; cursor: pointer; font-weight: bold;
  }
  .theme-btn.active { background: #00d9ff; color: #12121f; border-color: #00d9ff; }

  .rooms-section { margin-bottom: 20px; }
  .rooms-section h3 {
    font-size: 15px; text-transform: uppercase; letter-spacing: 1px;
    color: var(--muted); margin-bottom: 12px;
  }
  .room-code-input { display: flex; gap: 10px; margin-bottom: 14px; }
  .room-code-input input {
    flex: 1; padding: 12px 16px; border-radius: 12px;
    border: 1px solid var(--input-border);
    background: var(--input-bg); color: var(--text);
    font-size: 17px; outline: none; text-transform: uppercase; letter-spacing: 2px;
  }
  .room-code-input input:focus { border-color: #00d9ff; }
  .room-code-input button {
    padding: 12px 24px; border-radius: 12px; border: none;
    font-size: 16px; font-weight: bold; cursor: pointer;
    background: linear-gradient(90deg, #00d9ff, #a55eea); color: #12121f;
  }
  .room-list { display: flex; flex-direction: column; gap: 10px; }
  .room-item {
    display: flex; justify-content: space-between; align-items: center;
    padding: 12px 16px; border-radius: 12px;
    background: var(--card); border: 1px solid var(--card-border); font-size: 16px;
  }
  .room-item .code { font-weight: bold; color: #00d9ff; letter-spacing: 2px; }
  .room-item button {
    padding: 8px 18px; border-radius: 10px; border: none;
    font-size: 14px; font-weight: bold; cursor: pointer;
    background: linear-gradient(90deg, #00d9ff, #a55eea); color: #12121f;
  }
  .room-item button:disabled { opacity: 0.5; cursor: not-allowed; }
  .room-empty { color: var(--muted); font-size: 15px; text-align: center; padding: 12px; }
  .create-room-btn {
    padding: 14px 28px; border-radius: 14px; border: none;
    font-size: 17px; font-weight: bold; cursor: pointer;
    background: linear-gradient(90deg, #2ed573, #00d9ff); color: #12121f;
    margin-bottom: 14px; width: 100%;
  }
  .active-room {
    padding: 16px; border-radius: 14px; background: rgba(0,217,255,0.1);
    border: 2px dashed #00d9ff; text-align: center; margin-bottom: 14px;
  }
  .active-room .code { font-size: 30px; font-weight: bold; color: #00d9ff; letter-spacing: 4px; }
  .active-room .hint { font-size: 14px; color: var(--muted); margin-top: 8px; }

  /* ==================== ПОЛНОЭКРАННАЯ СТРАНИЦА ТАПА ==================== */
  #earnPage {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: none;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: radial-gradient(circle at 50% 30%, #ff6b9d 0%, #7b2c5e 60%, #1a0a14 100%);
    color: #fff;
    padding: 20px;
    overflow: hidden;
  }
  #earnPage.show { display: flex; }

  #earnPage .close-earn {
    position: absolute;
    top: 20px;
    left: 20px;
    padding: 12px 24px;
    border-radius: 50px;
    border: 2px solid rgba(255,255,255,0.4);
    background: rgba(0,0,0,0.3);
    color: #fff;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    z-index: 60;
  }
  #earnPage .close-earn:hover { background: rgba(0,0,0,0.5); }

  #earnPage h2 {
    font-size: clamp(28px, 5vw, 48px);
    margin-bottom: 6px;
    text-align: center;
    text-shadow: 0 2px 12px rgba(0,0,0,0.5);
  }
  #earnPage .earn-sub {
    font-size: clamp(13px, 1.8vw, 18px);
    color: rgba(255,255,255,0.85);
    margin-bottom: 24px;
    text-align: center;
    max-width: 700px;
    line-height: 1.5;
  }

  .earn-stats {
    display: flex;
    gap: 16px;
    justify-content: center;
    margin-bottom: 24px;
    flex-wrap: wrap;
    width: 100%;
    max-width: 900px;
  }
  .earn-stat {
    background: rgba(0,0,0,0.35);
    border: 2px solid rgba(255,255,255,0.25);
    border-radius: 18px;
    padding: 16px 28px;
    min-width: 180px;
    text-align: center;
    backdrop-filter: blur(10px);
  }
  .earn-stat .label {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: rgba(255,255,255,0.75);
    margin-bottom: 4px;
  }
  .earn-stat .value {
    font-size: clamp(26px, 4vw, 40px);
    font-weight: bold;
  }
  .earn-stat .value.taps { color: #ffd32a; }
  .earn-stat .value.real { color: #2ed573; }
  .earn-stat .value.game { color: #00d9ff; }

  .earn-progress {
    width: 100%;
    max-width: 700px;
    height: 30px;
    background: rgba(0,0,0,0.4);
    border-radius: 16px;
    margin-bottom: 24px;
    overflow: hidden;
    position: relative;
    border: 2px solid rgba(255,255,255,0.2);
  }
  .earn-progress-fill {
    height: 100%;
    width: 0%;
    background: linear-gradient(90deg, #ffd32a, #ff6b9d);
    transition: width 0.2s;
  }
  .earn-progress-text {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: bold;
    color: #fff;
    text-shadow: 0 1px 4px rgba(0,0,0,0.8);
  }

  .tap-btn {
    width: min(70vw, 70vh, 420px);
    height: min(70vw, 70vh, 420px);
    border-radius: 50%;
    border: 10px solid #ffd32a;
    background: radial-gradient(circle at 35% 30%, #ffe066, #ff6b9d 60%, #d6336c);
    color: #fff;
    font-size: clamp(28px, 5vw, 48px);
    font-weight: bold;
    cursor: pointer;
    user-select: none;
    box-shadow: 0 0 60px rgba(255, 211, 42, 0.6),
                inset 0 -14px 30px rgba(0,0,0,0.25);
    transition: transform 0.08s;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 6px;
    line-height: 1.1;
    text-shadow: 0 2px 10px rgba(0,0,0,0.5);
    margin-bottom: 24px;
  }
  .tap-btn:active { transform: scale(0.94); }
  .tap-btn small {
    font-size: clamp(14px, 1.8vw, 20px);
    font-weight: normal;
    opacity: 0.95;
  }

  .withdraw-btn {
    padding: 16px 40px;
    border-radius: 16px;
    border: none;
    font-size: clamp(16px, 2vw, 22px);
    font-weight: bold;
    cursor: pointer;
    background: linear-gradient(90deg, #2ed573, #00d9ff);
    color: #12121f;
    box-shadow: 0 8px 25px rgba(46, 213, 115, 0.5);
    transition: transform 0.15s;
  }
  .withdraw-btn:hover:not(:disabled) { transform: translateY(-2px); }
  .withdraw-btn:disabled { opacity: 0.4; cursor: not-allowed; box-shadow: none; }

  .earn-hint {
    font-size: clamp(12px, 1.5vw, 16px);
    color: rgba(255,255,255,0.8);
    margin-top: 16px;
    text-align: center;
    line-height: 1.5;
    max-width: 700px;
  }
</style>
</head>
<body>

  <h1>🎲 Кости на деньги</h1>
  <div class="subtitle">У бота бесконечный баланс. Тапай и зарабатывай реальные рубли!</div>

  <!-- Верхняя зона: балансы, под ними — ряд кнопок -->
  <div class="top-zone">
    <div class="balances-row">
      <div class="balance-card">
        <div class="label">Твой баланс</div>
        <div class="value" id="playerBalance">1000 ₽</div>
      </div>
      <div class="balance-card enemy">
        <div class="label">Баланс бота</div>
        <div class="value">∞</div>
      </div>
    </div>
    <div class="buttons-row">
      <button class="top-btn shop" id="shopBtn">🛒 МАГАЗИН</button>
      <button class="top-btn history" id="historyBtn">📜 ИСТОРИЯ</button>
      <button class="top-btn rooms" id="roomsBtn">🎮 КОМНАТЫ</button>
      <button class="top-btn settings" id="settingsBtn">⚙️ НАСТРОЙКИ</button>
      <button class="top-btn earn" id="earnBtn">💸 ЗАРАБОТАТЬ</button>
    </div>
  </div>

  <div class="bet-panel">
    <div class="bet-label">Твоя ставка</div>
    <div class="bet-chips" id="betChips">
      <button class="chip" data-bet="50">50</button>
      <button class="chip" data-bet="100">100</button>
      <button class="chip" data-bet="250">250</button>
      <button class="chip" data-bet="500">500</button>
      <button class="chip" data-bet="1000">1000</button>
    </div>
    <div class="custom-bet">
      <input type="number" id="customBet" min="1" placeholder="Своя ставка">
    </div>
  </div>

  <div class="dice-count-panel">
    <div class="bet-label">Количество кубиков (до 5)</div>
    <div class="dice-count-chips" id="diceCountChips">
      <button class="count-chip" data-count="1">1</button>
      <button class="count-chip" data-count="2">2</button>
      <button class="count-chip" data-count="3">3</button>
      <button class="count-chip" data-count="4">4</button>
      <button class="count-chip" data-count="5">5</button>
    </div>
  </div>

  <div class="arena">
    <div class="player-side">
      <div class="player-name you">Ты</div>
      <div class="dice-row" id="playerDiceRow"></div>
      <div class="dice-value you" id="playerValue">—</div>
    </div>
    <div class="vs">VS</div>
    <div class="player-side">
      <div class="player-name enemy">Бот</div>
      <div class="dice-row" id="enemyDiceRow"></div>
      <div class="dice-value enemy" id="enemyValue">—</div>
    </div>
  </div>

  <button class="roll-btn" id="rollBtn">БРОСИТЬ</button>

  <div class="result" id="result">Сделай ставку и выбери количество кубиков</div>

  <div class="history-card" id="historyCard">
    <h3>История раундов</h3>
    <div class="history-list" id="history"></div>
  </div>

  <!-- Банкротство -->
  <div class="overlay" id="bankruptOverlay">
    <div class="modal" style="border-color:#ff4757;box-shadow:0 0 40px rgba(255,71,87,0.4)">
      <h2 style="color:#ff4757">💀 Банкрот!</h2>
      <p>Ты потерял все деньги. Хочешь начать заново с 1000 ₽?<br>Косметика и улучшения сохранятся.</p>
      <button class="close-btn" id="restartBtn">Начать заново</button>
    </div>
  </div>

  <!-- Магазин -->
  <div class="overlay" id="shopOverlay">
    <div class="modal">
      <h2>🛒 Магазин</h2>
      <p>Твой баланс: <b id="shopBalance" style="color:#00d9ff">1000 ₽</b></p>
      <div class="shop-tabs">
        <button class="shop-tab active" data-tab="diceColor">Цвет кубика</button>
        <button class="shop-tab" data-tab="pipColor">Цвет точек</button>
        <button class="shop-tab" data-tab="bg">Фон</button>
        <button class="shop-tab" data-tab="effect">Эффект</button>
        <button class="shop-tab" data-tab="luck">🍀 Удача</button>
      </div>
      <div class="luck-info" id="luckInfo"></div>
      <div class="shop-grid" id="shopGrid"></div>
      <button class="close-btn" id="closeShopBtn">Закрыть</button>
    </div>
  </div>

  <!-- Настройки -->
  <div class="overlay" id="settingsOverlay">
    <div class="modal">
      <h2>⚙️ Настройки</h2>
      <div class="settings-row">
        <label>Показывать историю всегда</label>
        <label class="switch">
          <input type="checkbox" id="alwaysHistoryToggle">
          <span class="slider"></span>
        </label>
      </div>
      <div class="settings-row">
        <label>Тема</label>
        <div class="theme-buttons">
          <button class="theme-btn active" id="themeDark">Тёмная</button>
          <button class="theme-btn" id="themeLight">Светлая</button>
        </div>
      </div>
      <button class="close-btn" id="closeSettingsBtn">Закрыть</button>
    </div>
  </div>

  <!-- Комнаты -->
  <div class="overlay" id="roomsOverlay">
    <div class="modal">
      <h2>🎮 Комнаты</h2>
      <div id="activeRoomBox"></div>
      <div class="rooms-section">
        <h3>Создать комнату</h3>
        <button class="create-room-btn" id="createRoomBtn">СОЗДАТЬ КОМНАТУ</button>
      </div>
      <div class="rooms-section">
        <h3>Войти по коду</h3>
        <div class="room-code-input">
          <input type="text" id="roomCodeInput" placeholder="КОД" maxlength="6">
          <button id="joinRoomBtn">ВОЙТИ</button>
        </div>
      </div>
      <div class="rooms-section">
        <h3>Поиск игр (открытые комнаты)</h3>
        <div class="room-list" id="roomList"></div>
      </div>
      <button class="close-btn" id="closeRoomsBtn">Закрыть</button>
    </div>
  </div>

  <!-- ==================== ПОЛНОЭКРАННАЯ СТРАНИЦА ТАПА ==================== -->
  <div id="earnPage">
    <button class="close-earn" id="closeEarnBtn">← Назад в игру</button>
    <h2>💸 Заработок</h2>
    <div class="earn-sub">
      Каждый тап = <b>1 натап-рубль</b>. Курс: <b>1000 натап-рублей = 1 ₽</b> реальных.<br>
      Лимита нет — тапай сколько хочешь и выводи в игру!
    </div>

    <div class="earn-stats">
      <div class="earn-stat">
        <div class="label">Натапано</div>
        <div class="value taps" id="tapCount">0</div>
      </div>
      <div class="earn-stat">
        <div class="label">Реальных ₽</div>
        <div class="value real" id="realEarned">0 ₽</div>
      </div>
      <div class="earn-stat">
        <div class="label">В игре</div>
        <div class="value game" id="gameFromTaps">0 ₽</div>
      </div>
    </div>

    <div class="earn-progress">
      <div class="earn-progress-fill" id="earnProgressFill"></div>
      <div class="earn-progress-text" id="earnProgressText">0 / 1000</div>
    </div>

    <button class="tap-btn" id="tapBtn">
      ТАП
      <small>+1 натап-рубль</small>
    </button>

    <button class="withdraw-btn" id="withdrawBtn" disabled>ВЫВЕСТИ 1 ₽ В ИГРУ</button>

    <div class="earn-hint">
      Когда накопится 1000 натап-рублей — нажми «Вывести»,<br>
      и 1 ₽ реальных поступит на твой игровой баланс.
    </div>
  </div>

<script>
// ======================= КОНСТАНТЫ =======================
const PIPS = {
  1: [4], 2: [0, 8], 3: [0, 4, 8],
  4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8]
};
const FACE_VALUES = { front: 1, back: 6, right: 3, left: 4, top: 2, bottom: 5 };
const ROTATIONS = {
  1: { x: 0, y: 0 }, 2: { x: -90, y: 0 }, 3: { x: 0, y: -90 },
  4: { x: 0, y: 90 }, 5: { x: 90, y: 0 }, 6: { x: 0, y: 180 }
};
const TAP_RATE = 1000;
const MAX_DICE = 5;

// ======================= МАГАЗИН =======================
const SHOP_ITEMS = {
  diceColor: [
    { id: 'classic', name: 'Классика', price: 0, faceBg: 'linear-gradient(145deg, #ffffff, #d8d8d8)', faceBorder: '#bbb' },
    { id: 'dark', name: 'Тёмный', price: 100, faceBg: 'linear-gradient(145deg, #3a3a4a, #1a1a2a)', faceBorder: '#555' },
    { id: 'gold', name: 'Золотой', price: 250, faceBg: 'linear-gradient(145deg, #ffe066, #d4a017)', faceBorder: '#b8860b' },
    { id: 'red', name: 'Красный', price: 250, faceBg: 'linear-gradient(145deg, #ff6b6b, #c0392b)', faceBorder: '#8b0000' },
    { id: 'blue', name: 'Синий', price: 250, faceBg: 'linear-gradient(145deg, #4dabf7, #1864ab)', faceBorder: '#0b3d91' },
    { id: 'emerald', name: 'Изумруд', price: 400, faceBg: 'linear-gradient(145deg, #51cf66, #2b8a3e)', faceBorder: '#1b5e20' },
    { id: 'purple', name: 'Фиолет', price: 400, faceBg: 'linear-gradient(145deg, #b197fc, #5f3dc4)', faceBorder: '#3b1f7a' },
    { id: 'rainbow', name: 'Радуга', price: 800, faceBg: 'linear-gradient(135deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff)', faceBorder: '#a55eea' },
    { id: 'neon', name: 'Неон', price: 1200, faceBg: 'linear-gradient(145deg, #00fff0, #00d9ff)', faceBorder: '#00aaff' },
    { id: 'fire', name: 'Огненный', price: 1500, faceBg: 'linear-gradient(145deg, #ff9f1a, #e63946)', faceBorder: '#b91c1c' }
  ],
  pipColor: [
    { id: 'classic', name: 'Чёрные', price: 0, color: 'radial-gradient(circle at 30% 30%, #444, #111)' },
    { id: 'white', name: 'Белые', price: 100, color: 'radial-gradient(circle at 30% 30%, #fff, #ccc)' },
    { id: 'red', name: 'Красные', price: 200, color: 'radial-gradient(circle at 30% 30%, #ff6b6b, #c0392b)' },
    { id: 'gold', name: 'Золотые', price: 300, color: 'radial-gradient(circle at 30% 30%, #ffe066, #d4a017)' },
    { id: 'green', name: 'Зелёные', price: 300, color: 'radial-gradient(circle at 30% 30%, #51cf66, #2b8a3e)' },
    { id: 'purple', name: 'Фиолет', price: 400, color: 'radial-gradient(circle at 30% 30%, #b197fc, #5f3dc4)' },
    { id: 'cyan', name: 'Голубые', price: 400, color: 'radial-gradient(circle at 30% 30%, #00fff0, #00aaff)' },
    { id: 'pink', name: 'Розовые', price: 500, color: 'radial-gradient(circle at 30% 30%, #ff8fab, #d6336c)' },
    { id: 'rainbow', name: 'Радуга', price: 1000, color: 'linear-gradient(135deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff)' }
  ],
  bg: [
    { id: 'default', name: 'Ночной', price: 0, css: 'radial-gradient(circle at 50% 0%, #2a2a4a 0%, #12121f 70%)' },
    { id: 'blue', name: 'Океан', price: 200, css: 'radial-gradient(circle at 50% 0%, #1a3a5c 0%, #0a1420 70%)' },
    { id: 'green', name: 'Лес', price: 200, css: 'radial-gradient(circle at 50% 0%, #1a4d2e 0%, #0a1410 70%)' },
    { id: 'purple', name: 'Ночь', price: 300, css: 'radial-gradient(circle at 50% 0%, #3a1a5c 0%, #0f0a14 70%)' },
    { id: 'red', name: 'Огонь', price: 400, css: 'radial-gradient(circle at 50% 0%, #5c1a1a 0%, #1a0a0a 70%)' },
    { id: 'gold', name: 'Золото', price: 600, css: 'radial-gradient(circle at 50% 0%, #4a3a1a 0%, #14100a 70%)' },
    { id: 'rainbow', name: 'Радуга', price: 1000, css: 'linear-gradient(135deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff, #a55eea)' }
  ],
  effect: [
    { id: 'none', name: 'Без эффекта', price: 0, icon: '—' },
    { id: 'sparkle', name: 'Искры', price: 300, icon: '✨' },
    { id: 'fire', name: 'Пламя', price: 400, icon: '🔥' },
    { id: 'stars', name: 'Звёзды', price: 500, icon: '⭐' },
    { id: 'hearts', name: 'Сердечки', price: 600, icon: '❤️' },
    { id: 'crown', name: 'Корона', price: 800, icon: '👑' },
    { id: 'skull', name: 'Череп', price: 900, icon: '💀' },
    { id: 'rainbow', name: 'Радуга', price: 1200, icon: '🌈' },
    { id: 'diamond', name: 'Алмаз', price: 1500, icon: '💎' },
    { id: 'fireworks', name: 'Фейерверк', price: 2000, icon: '🎆' }
  ],
  luck: [
    { id: 'none', name: 'Без удачи', price: 0, chance: 0, highThreshold: 4 },
    { id: 'lvl1', name: 'Удача I', price: 2000, chance: 10, highThreshold: 4 },
    { id: 'lvl2', name: 'Удача II', price: 5000, chance: 20, highThreshold: 4 },
    { id: 'lvl3', name: 'Удача III', price: 10000, chance: 30, highThreshold: 5 },
    { id: 'lvl4', name: 'Удача IV', price: 20000, chance: 45, highThreshold: 5 },
    { id: 'lvl5', name: 'Удача V', price: 40000, chance: 55, highThreshold: 5 },
    { id: 'lvl6', name: 'Удача VI', price: 80000, chance: 65, highThreshold: 5 },
    { id: 'lvl7', name: '🍀 Мега-удача', price: 150000, chance: 70, highThreshold: 5 }
  ]
};

// ======================= СОСТОЯНИЕ =======================
let playerBalance = 1000;
let currentBet = 100;
let diceCount = 1;
let isRolling = false;
let history = [];
let currentShopTab = 'diceColor';
let showHistoryAlways = false;
let theme = 'dark';
let activeRoom = null;
let tapCount = 0;

let cosmetics = loadCosmetics();

// ======================= LOCALSTORAGE =======================
function loadCosmetics() {
  try {
    const saved = JSON.parse(localStorage.getItem('diceCosmetics'));
    if (saved && saved.owned && saved.equipped) return saved;
  } catch (e) {}
  return {
    owned: ['diceColor:classic', 'pipColor:classic', 'bg:default', 'effect:none', 'luck:none'],
    equipped: { diceColor: 'classic', pipColor: 'classic', bg: 'default', effect: 'none', luck: 'none' }
  };
}
function saveCosmetics() { localStorage.setItem('diceCosmetics', JSON.stringify(cosmetics)); }
function isOwned(tab, id) { return cosmetics.owned.includes(tab + ':' + id); }
function isEquipped(tab, id) { return cosmetics.equipped[tab] === id; }
function equipItem(tab, id) { cosmetics.equipped[tab] = id; saveCosmetics(); applyCosmetics(); renderShop(); }
function buyItem(tab, item) {
  if (playerBalance < item.price) { alert('Недостаточно денег!'); return; }
  playerBalance -= item.price;
  cosmetics.owned.push(tab + ':' + item.id);
  saveCosmetics();
  updateBalanceUI();
  renderShop();
  applyCosmetics();
}

// ======================= УДАЧА =======================
function getLuckConfig() {
  const id = cosmetics.equipped.luck;
  return SHOP_ITEMS.luck.find(l => l.id === id) || SHOP_ITEMS.luck[0];
}
function rollValueWithLuck() {
  const cfg = getLuckConfig();
  if (cfg.chance > 0 && Math.random() * 100 < cfg.chance) {
    const min = cfg.highThreshold;
    return min + Math.floor(Math.random() * (7 - min));
  }
  return Math.floor(Math.random() * 6) + 1;
}

// ======================= ПРИМЕНЕНИЕ КОСМЕТИКИ =======================
function applyCosmetics() {
  const diceItem = SHOP_ITEMS.diceColor.find(d => d.id === cosmetics.equipped.diceColor);
  if (diceItem) {
    document.documentElement.style.setProperty('--dice-face-bg', diceItem.faceBg);
    document.documentElement.style.setProperty('--dice-face-border', diceItem.faceBorder);
  }
  const pipItem = SHOP_ITEMS.pipColor.find(p => p.id === cosmetics.equipped.pipColor);
  if (pipItem) {
    document.documentElement.style.setProperty('--dice-pip-color', pipItem.color);
  }
  if (theme === 'dark') {
    const bgItem = SHOP_ITEMS.bg.find(b => b.id === cosmetics.equipped.bg);
    if (bgItem) document.body.style.background = bgItem.css;
  }
}

// ======================= ТЕМА =======================
function applyTheme() {
  if (theme === 'light') {
    document.body.classList.add('light');
    document.body.style.background = '';
  } else {
    document.body.classList.remove('light');
    const bgItem = SHOP_ITEMS.bg.find(b => b.id === cosmetics.equipped.bg);
    if (bgItem) document.body.style.background = bgItem.css;
  }
}

// ======================= КУБИКИ =======================
function fillFace(faceEl, value) {
  const pips = faceEl.querySelectorAll('.pip');
  pips.forEach(p => p.classList.remove('on'));
  PIPS[value].forEach(idx => pips[idx].classList.add('on'));
}
function createDiceElement() {
  const scene = document.createElement('div');
  scene.className = 'dice-scene';
  const dice = document.createElement('div');
  dice.className = 'dice';
  ['front', 'back', 'right', 'left', 'top', 'bottom'].forEach(name => {
    const face = document.createElement('div');
    face.className = 'face ' + name;
    for (let i = 0; i < 9; i++) {
      const pip = document.createElement('div');
      pip.className = 'pip';
      face.appendChild(pip);
    }
    fillFace(face, FACE_VALUES[name]);
    dice.appendChild(face);
  });
  scene.appendChild(dice);
  return scene;
}
function animateDice(diceEl, value) {
  const r = ROTATIONS[value];
  const spin = 360 * (2 + Math.floor(Math.random() * 2));
  diceEl.style.transform = `rotateX(${r.x + spin}deg) rotateY(${r.y + spin}deg)`;
}

// ======================= DOM =======================
const playerBalanceEl = document.getElementById('playerBalance');
const betChipsEl = document.getElementById('betChips');
const customBetEl = document.getElementById('customBet');
const diceCountChipsEl = document.getElementById('diceCountChips');
const rollBtn = document.getElementById('rollBtn');
const resultEl = document.getElementById('result');
const playerDiceRow = document.getElementById('playerDiceRow');
const enemyDiceRow = document.getElementById('enemyDiceRow');
const playerValueEl = document.getElementById('playerValue');
const enemyValueEl = document.getElementById('enemyValue');
const historyEl = document.getElementById('history');
const historyCard = document.getElementById('historyCard');
const historyBtn = document.getElementById('historyBtn');
const bankruptOverlay = document.getElementById('bankruptOverlay');
const restartBtn = document.getElementById('restartBtn');
const shopOverlay = document.getElementById('shopOverlay');
const shopBtn = document.getElementById('shopBtn');
const closeShopBtn = document.getElementById('closeShopBtn');
const shopGrid = document.getElementById('shopGrid');
const shopBalance = document.getElementById('shopBalance');
const shopTabs = document.querySelectorAll('.shop-tab');
const luckInfo = document.getElementById('luckInfo');
const settingsOverlay = document.getElementById('settingsOverlay');
const settingsBtn = document.getElementById('settingsBtn');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const alwaysHistoryToggle = document.getElementById('alwaysHistoryToggle');
const themeDark = document.getElementById('themeDark');
const themeLight = document.getElementById('themeLight');
const roomsOverlay = document.getElementById('roomsOverlay');
const roomsBtn = document.getElementById('roomsBtn');
const closeRoomsBtn = document.getElementById('closeRoomsBtn');
const createRoomBtn = document.getElementById('createRoomBtn');
const roomCodeInput = document.getElementById('roomCodeInput');
const joinRoomBtn = document.getElementById('joinRoomBtn');
const roomList = document.getElementById('roomList');
const activeRoomBox = document.getElementById('activeRoomBox');
const earnPage = document.getElementById('earnPage');
const earnBtn = document.getElementById('earnBtn');
const closeEarnBtn = document.getElementById('closeEarnBtn');
const tapBtn = document.getElementById('tapBtn');
const tapCountEl = document.getElementById('tapCount');
const realEarnedEl = document.getElementById('realEarned');
const gameFromTapsEl = document.getElementById('gameFromTaps');
const earnProgressFill = document.getElementById('earnProgressFill');
const earnProgressText = document.getElementById('earnProgressText');
const withdrawBtn = document.getElementById('withdrawBtn');

// ======================= UI =======================
function updateBalanceUI() {
  playerBalanceEl.textContent = playerBalance + ' ₽';
  playerBalanceEl.style.color = playerBalance < 100 ? '#ff4757' : '#00d9ff';
  shopBalance.textContent = playerBalance + ' ₽';
}
function updateBetUI() {
  betChipsEl.querySelectorAll('.chip').forEach(chip => {
    const betVal = Number(chip.dataset.bet);
    chip.classList.toggle('active', betVal === currentBet);
    chip.disabled = betVal > playerBalance || isRolling;
  });
  customBetEl.value = currentBet;
  customBetEl.max = playerBalance;
  customBetEl.disabled = isRolling;
}
function updateDiceCountUI() {
  diceCountChipsEl.querySelectorAll('.count-chip').forEach(chip => {
    const c = Number(chip.dataset.count);
    chip.classList.toggle('active', c === diceCount);
    chip.disabled = isRolling;
  });
}
function renderHistory() {
  historyEl.innerHTML = '';
  history.slice(0, 8).forEach(item => {
    const el = document.createElement('div');
    el.className = 'history-item ' + item.type;
    el.textContent = `${item.p} : ${item.e}`;
    historyEl.appendChild(el);
  });
}
function updateHistoryVisibility() {
  if (showHistoryAlways) historyCard.classList.add('visible');
  else historyCard.classList.remove('visible');
}

// ======================= ВЫБОР СТАВКИ =======================
betChipsEl.addEventListener('click', e => {
  const chip = e.target.closest('.chip');
  if (!chip || chip.disabled || isRolling) return;
  currentBet = Number(chip.dataset.bet);
  updateBetUI();
});
customBetEl.addEventListener('input', () => {
  if (isRolling) return;
  let val = parseInt(customBetEl.value) || 1;
  val = Math.max(1, Math.min(playerBalance, val));
  currentBet = val;
  updateBetUI();
});

// ======================= КОЛИЧЕСТВО КУБИКОВ =======================
diceCountChipsEl.addEventListener('click', e => {
  const chip = e.target.closest('.count-chip');
  if (!chip || chip.disabled || isRolling) return;
  diceCount = Math.min(MAX_DICE, Number(chip.dataset.count));
  updateDiceCountUI();
  rebuildDiceRows();
});
function rebuildDiceRows() {
  playerDiceRow.innerHTML = '';
  enemyDiceRow.innerHTML = '';
  for (let i = 0; i < diceCount; i++) {
    playerDiceRow.appendChild(createDiceElement());
    enemyDiceRow.appendChild(createDiceElement());
  }
}

// ======================= БРОСОК =======================
function rollDice() {
  if (isRolling) return;
  if (currentBet < 1) { resultEl.textContent = 'Ставка должна быть хотя бы 1 ₽'; resultEl.className = 'result'; return; }
  if (currentBet > playerBalance) { resultEl.textContent = 'У тебя не хватает денег на такую ставку!'; resultEl.className = 'result lose'; return; }

  isRolling = true;
  rollBtn.disabled = true;
  resultEl.textContent = 'Бросаем...';
  resultEl.className = 'result';
  playerValueEl.textContent = '...';
  enemyValueEl.textContent = '...';

  const playerVals = [];
  const enemyVals = [];
  for (let i = 0; i < diceCount; i++) {
    playerVals.push(rollValueWithLuck());
    enemyVals.push(Math.floor(Math.random() * 6) + 1);
  }

  const pDiceEls = playerDiceRow.querySelectorAll('.dice');
  const eDiceEls = enemyDiceRow.querySelectorAll('.dice');
  pDiceEls.forEach((el, i) => animateDice(el, playerVals[i]));
  eDiceEls.forEach((el, i) => animateDice(el, enemyVals[i]));

  setTimeout(() => {
    const playerSum = playerVals.reduce((a, b) => a + b, 0);
    const enemySum = enemyVals.reduce((a, b) => a + b, 0);
    playerValueEl.textContent = `${playerSum} (${playerVals.join('+')})`;
    enemyValueEl.textContent = `${enemySum} (${enemyVals.join('+')})`;
    resolveRound(playerSum, enemySum);
    isRolling = false;
    rollBtn.disabled = false;
    updateBetUI();
    updateDiceCountUI();
  }, 850);
}

// ======================= ИСХОД =======================
function resolveRound(playerSum, enemySum) {
  const bet = currentBet;
  if (playerSum > enemySum) {
    playerBalance += bet;
    resultEl.innerHTML = `🎉 Ты выиграл <b>+${bet} ₽</b>! (${playerSum} : ${enemySum})`;
    resultEl.className = 'result win pop';
    history.unshift({ p: playerSum, e: enemySum, type: 'win' });
  } else if (playerSum < enemySum) {
    playerBalance -= bet;
    resultEl.innerHTML = `💥 Ты проиграл <b>-${bet} ₽</b>. (${playerSum} : ${enemySum})`;
    resultEl.className = 'result lose pop';
    history.unshift({ p: playerSum, e: enemySum, type: 'lose' });
  } else {
    resultEl.innerHTML = `🤝 Ничья! Ставка возвращена. (${playerSum} : ${enemySum})`;
    resultEl.className = 'result tie pop';
    history.unshift({ p: playerSum, e: enemySum, type: 'tie' });
  }
  if (history.length > 8) history.pop();
  updateBalanceUI();
  updateBetUI();
  renderHistory();
  if (playerBalance <= 0) {
    playerBalance = 0;
    updateBalanceUI();
    setTimeout(() => { bankruptOverlay.classList.add('show'); }, 600);
  }
}

// ======================= МАГАЗИН =======================
function renderShop() {
  shopBalance.textContent = playerBalance + ' ₽';
  const items = SHOP_ITEMS[currentShopTab];
  if (currentShopTab === 'luck') {
    const cfg = getLuckConfig();
    const lvl = SHOP_ITEMS.luck.findIndex(l => l.id === cfg.id);
    luckInfo.innerHTML = `Текущий шанс большого числа: <b>${cfg.chance}%</b> (уровень ${lvl}/${SHOP_ITEMS.luck.length - 1})<br>Большие числа: ${cfg.highThreshold === 4 ? '4–6' : '5–6'}`;
  } else {
    luckInfo.innerHTML = '';
  }
  shopGrid.innerHTML = '';
  items.forEach(item => {
    const owned = isOwned(currentShopTab, item.id);
    const equipped = isEquipped(currentShopTab, item.id);
    const el = document.createElement('div');
    el.className = 'shop-item';
    if (owned) el.classList.add('owned');
    if (equipped) el.classList.add('equipped');

    const preview = document.createElement('div');
    preview.className = 'shop-preview';
    if (currentShopTab === 'diceColor') {
      const mini = document.createElement('div');
      mini.className = 'mini-dice';
      mini.style.background = item.faceBg;
      mini.style.borderColor = item.faceBorder;
      for (let i = 0; i < 9; i++) {
        const pip = document.createElement('div');
        pip.className = 'mini-pip';
        if (PIPS[5].includes(i)) pip.classList.add('on');
        mini.appendChild(pip);
      }
      preview.appendChild(mini);
    } else if (currentShopTab === 'pipColor') {
      const mini = document.createElement('div');
      mini.className = 'mini-dice';
      for (let i = 0; i < 9; i++) {
        const pip = document.createElement('div');
        pip.className = 'mini-pip';
        pip.style.background = item.color;
        if (PIPS[5].includes(i)) pip.classList.add('on');
        mini.appendChild(pip);
      }
      preview.appendChild(mini);
    } else if (currentShopTab === 'bg') {
      const bg = document.createElement('div');
      bg.className = 'mini-bg';
      bg.style.background = item.css;
      preview.appendChild(bg);
    } else if (currentShopTab === 'effect') {
      const eff = document.createElement('div');
      eff.className = 'mini-effect';
      eff.textContent = item.icon;
      preview.appendChild(eff);
    } else if (currentShopTab === 'luck') {
      const luckEl = document.createElement('div');
      luckEl.className = 'mini-luck';
      luckEl.textContent = item.chance === 0 ? '—' : item.chance + '%';
      preview.appendChild(luckEl);
    }
    el.appendChild(preview);

    const name = document.createElement('div');
    name.className = 'shop-name';
    name.textContent = item.name;
    el.appendChild(name);

    const price = document.createElement('div');
    price.className = 'shop-price';
    price.textContent = item.price === 0 ? 'Бесплатно' : item.price + ' ₽';
    el.appendChild(price);

    const btn = document.createElement('button');
    if (equipped) {
      btn.textContent = 'Надето';
      btn.className = 'equipped-btn';
      btn.disabled = true;
    } else if (owned) {
      btn.textContent = 'Надеть';
      btn.onclick = () => equipItem(currentShopTab, item.id);
    } else {
      btn.textContent = 'Купить';
      btn.disabled = playerBalance < item.price;
      btn.onclick = () => buyItem(currentShopTab, item);
    }
    el.appendChild(btn);
    shopGrid.appendChild(el);
  });
}

shopBtn.addEventListener('click', () => { shopOverlay.classList.add('show'); renderShop(); });
closeShopBtn.addEventListener('click', () => shopOverlay.classList.remove('show'));
shopOverlay.addEventListener('click', e => { if (e.target === shopOverlay) shopOverlay.classList.remove('show'); });
shopTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    shopTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentShopTab = tab.dataset.tab;
    renderShop();
  });
});

// ======================= НАСТРОЙКИ =======================
settingsBtn.addEventListener('click', () => {
  alwaysHistoryToggle.checked = showHistoryAlways;
  themeDark.classList.toggle('active', theme === 'dark');
  themeLight.classList.toggle('active', theme === 'light');
  settingsOverlay.classList.add('show');
});
closeSettingsBtn.addEventListener('click', () => settingsOverlay.classList.remove('show'));
settingsOverlay.addEventListener('click', e => { if (e.target === settingsOverlay) settingsOverlay.classList.remove('show'); });
alwaysHistoryToggle.addEventListener('change', () => {
  showHistoryAlways = alwaysHistoryToggle.checked;
  updateHistoryVisibility();
});
historyBtn.addEventListener('click', () => {
  if (showHistoryAlways) historyCard.classList.add('visible');
  else historyCard.classList.toggle('visible');
  historyCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
themeDark.addEventListener('click', () => {
  theme = 'dark';
  themeDark.classList.add('active');
  themeLight.classList.remove('active');
  applyTheme();
});
themeLight.addEventListener('click', () => {
  theme = 'light';
  themeLight.classList.add('active');
  themeDark.classList.remove('active');
  applyTheme();
});

// ======================= КОМНАТЫ =======================
const ROOMS_KEY = 'diceRooms';
function getRooms() {
  try { return JSON.parse(localStorage.getItem(ROOMS_KEY)) || {}; } catch (e) { return {}; }
}
function saveRooms(rooms) { localStorage.setItem(ROOMS_KEY, JSON.stringify(rooms)); }
function genRoomCode() { return Math.random().toString(36).slice(2, 7).toUpperCase(); }

function renderRooms() {
  const rooms = getRooms();
  if (activeRoom) {
    activeRoomBox.innerHTML = `<div class="active-room">
      <div>Активная комната</div>
      <div class="code">${activeRoom.code}</div>
      <div class="hint">${activeRoom.isHost ? 'Ты создатель. Жди второго игрока.' : 'Ты подключён.'}</div>
      <button class="create-room-btn" style="margin-top:8px;background:rgba(255,71,87,0.2);color:#ff4757;border:1px solid #ff4757" id="leaveRoomBtn">ВЫЙТИ</button>
    </div>`;
    document.getElementById('leaveRoomBtn').onclick = () => {
      const r = getRooms();
      if (activeRoom && r[activeRoom.code]) {
        if (activeRoom.isHost) delete r[activeRoom.code];
        else if (r[activeRoom.code].players) {
          r[activeRoom.code].players = r[activeRoom.code].players.filter(p => p !== 'me');
        }
        saveRooms(r);
      }
      activeRoom = null;
      renderRooms();
    };
  } else {
    activeRoomBox.innerHTML = '';
  }

  const list = Object.values(rooms).filter(r => r.players && r.players.length < 2);
  roomList.innerHTML = '';
  if (list.length === 0) {
    roomList.innerHTML = '<div class="room-empty">Открытых комнат нет. Создай свою!</div>';
  } else {
    list.forEach(r => {
      const el = document.createElement('div');
      el.className = 'room-item';
      el.innerHTML = `<span class="code">${r.code}</span>
        <span style="color:var(--muted);font-size:12px">Игроков: ${r.players.length}/2</span>
        <button ${activeRoom ? 'disabled' : ''}>ВОЙТИ</button>`;
      el.querySelector('button').onclick = () => joinRoom(r.code);
      roomList.appendChild(el);
    });
  }
}
function joinRoom(code) {
  const rooms = getRooms();
  const room = rooms[code];
  if (!room) { alert('Комната не найдена'); return; }
  if (room.players.length >= 2) { alert('Комната заполнена'); return; }
  room.players.push('me');
  saveRooms(rooms);
  activeRoom = { code, isHost: false };
  renderRooms();
}
createRoomBtn.addEventListener('click', () => {
  if (activeRoom) { alert('Сначала выйди из текущей комнаты'); return; }
  const rooms = getRooms();
  let code = genRoomCode();
  while (rooms[code]) code = genRoomCode();
  rooms[code] = { code, players: ['me'], createdAt: Date.now() };
  saveRooms(rooms);
  activeRoom = { code, isHost: true };
  renderRooms();
});
joinRoomBtn.addEventListener('click', () => {
  const code = roomCodeInput.value.trim().toUpperCase();
  if (!code) return;
  joinRoom(code);
  roomCodeInput.value = '';
});
roomsBtn.addEventListener('click', () => { renderRooms(); roomsOverlay.classList.add('show'); });
closeRoomsBtn.addEventListener('click', () => roomsOverlay.classList.remove('show'));
roomsOverlay.addEventListener('click', e => { if (e.target === roomsOverlay) roomsOverlay.classList.remove('show'); });
window.addEventListener('storage', e => {
  if (e.key === ROOMS_KEY && roomsOverlay.classList.contains('show')) renderRooms();
});

// ======================= ЗАРАБОТОК (ПОЛНОЭКРАННЫЙ ТАП) =======================
function updateEarnUI() {
  tapCountEl.textContent = tapCount;
  const real = tapCount / TAP_RATE;
  realEarnedEl.textContent = real.toFixed(2) + ' ₽';
  gameFromTapsEl.textContent = real.toFixed(2) + ' ₽';
  const rem = tapCount % TAP_RATE;
  const pct = rem / TAP_RATE * 100;
  earnProgressFill.style.width = pct + '%';
  earnProgressText.textContent = `${rem} / ${TAP_RATE}`;
  const canWithdraw = tapCount >= TAP_RATE;
  withdrawBtn.disabled = !canWithdraw;
  withdrawBtn.textContent = canWithdraw
    ? `ВЫВЕСТИ ${Math.floor(tapCount / TAP_RATE)} ₽ В ИГРУ`
    : `ВЫВЕСТИ 1 ₽ В ИГРУ`;
}

tapBtn.addEventListener('click', () => {
  tapCount += 1;
  updateEarnUI();
});

withdrawBtn.addEventListener('click', () => {
  if (tapCount < TAP_RATE) return;
  const withdrawRub = Math.floor(tapCount / TAP_RATE);
  tapCount -= withdrawRub * TAP_RATE;
  playerBalance += withdrawRub;
  updateBalanceUI();
  updateEarnUI();
  resultEl.innerHTML = `💸 Выведено <b>+${withdrawRub} ₽</b> на игровой баланс!`;
  resultEl.className = 'result win pop';
});

earnBtn.addEventListener('click', () => {
  updateEarnUI();
  earnPage.classList.add('show');
});
closeEarnBtn.addEventListener('click', () => earnPage.classList.remove('show'));

// ======================= РЕСТАРТ =======================
restartBtn.addEventListener('click', () => {
  playerBalance = 1000;
  currentBet = 100;
  diceCount = 1;
  history = [];
  bankruptOverlay.classList.remove('show');
  updateBalanceUI();
  updateBetUI();
  updateDiceCountUI();
  renderHistory();
  rebuildDiceRows();
  playerValueEl.textContent = '—';
  enemyValueEl.textContent = '—';
  resultEl.textContent = 'Сделай ставку и выбери количество кубиков';
  resultEl.className = 'result';
});

// ======================= СОБЫТИЯ =======================
rollBtn.addEventListener('click', rollDice);
document.addEventListener('keydown', e => {
  if (e.code === 'Space' || e.code === 'Enter') {
    e.preventDefault();
    if (!bankruptOverlay.classList.contains('show') &&
        !shopOverlay.classList.contains('show') &&
        !settingsOverlay.classList.contains('show') &&
        !roomsOverlay.classList.contains('show') &&
        !earnPage.classList.contains('show')) {
      rollDice();
    }
  }
});

// ======================= СТАРТ =======================
applyCosmetics();
applyTheme();
updateBalanceUI();
updateBetUI();
updateDiceCountUI();
rebuildDiceRows();
renderHistory();
updateHistoryVisibility();
updateEarnUI();
</script>
</body>
</html>
