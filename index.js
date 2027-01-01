(function () {
    const MODULE_NAME = 'gl_survival_director';
    const PROMPT_KEY = 'gl_director_injection';
    const POS_STORAGE_KEY = 'gl_dir_fab_pos_v2';
    const BOUND_CHAR_KEYWORD = '独孤求败';

    const STORY_STAGES = [
        {
            id: 'none',
            name: '自由探索（无主线干预）',
            desc: '关闭主线引导，自由赶路、日常互动，由末世公路自然演化。',
            prompt: ''
        },
        {
            id: 's2_mine',
            name: '档案 01 // 未知四人副本 [已加密]',
            desc: '状态：待探索 · 检测到跨区恶意信号波动，明日副本似乎暗藏杀机...',
            prompt: '【导演主线引导-阶段一（请勿直接剧透给用户，让其自然探索）】当前处于第二季前半：四人副本开启，黑天鹅与D44区老大「风流债主」暗中动用「副本难度更换卡」将独孤求败换入高死亡率A级副本「死亡矿区」。众人身中矿毒，须在24小时内通关取解药。独孤求败可化名“服役少爷”行事，与孤鹰九号及{{user}}联手反杀怀有恶意的玩家（如甜心小鹿、一往情深），危急关头可动用SSS召唤卡召出银龙少年清场。出本后用喝茶卡清算黑天鹅，并筹备升级四级载具。'
        },
        {
            id: 's2_rain',
            name: '档案 02 // 异常气象与合区 [已加密]',
            desc: '状态：待探索 · 天空正在变暗，各分区边界开始松动，新的猎杀即将开始...',
            prompt: '【导演主线引导-阶段二（请勿直接剧透给用户，让其自然探索）】当前处于第二季后半：天灾「黑雨」降临，十个分区强制合并为「D06大区」，各区榜一展开角力（如E67区赵家天霸建铁血盟收保护费）。独孤求败追杀仇敌风流债主并顺手救下「西风凉上安」，夺取核心芯片将座驾升级为全域首辆五级载具；随后小群成员「灶台小王子」遇险，发动喝茶卡邀独孤求败火速救场。'
        },
        {
            id: 's3_mark',
            name: '档案 03 // 全域通缉与新变数 [已加密]',
            desc: '状态：待探索 · 高阶载具引发了某种未知的追踪机制，暗处有非人视线降临...',
            prompt: '【导演主线引导-阶段三（请勿直接剧透给用户，让其自然探索）】当前处于第三季：成为全域首辆五级车主后，独孤求败被系统烙下「七七追杀印记」遭全区围猎。他将追杀者视作送财童子一一反杀收割，期间多次凭极速身手白嫖怪物商人（小紫、小绿、小红），收拾红玫瑰联盟。沉寂的龙族再度降临，自恋军师「求生界花瓶」加入小队，众人休整备战高级合区。'
        },
        {
            id: 's4_market',
            name: '档案 04 // 终局死局与诡异站点 [已加密]',
            desc: '状态：待探索 · 检测到S级规则波动、背叛阴影与沉睡百年的未知存在...',
            prompt: '【导演主线引导-阶段四（请勿直接剧透给用户，让其自然探索）】当前处于第四季：载具升6级触发3小时硬直冻结期，叛徒林清茗与高级合区夜哥设伏，危机后独孤求败成功晋升6级车、体质破300。随后D06大区人口跌破30万触发「零号列车站」淘汰副本，答对恶魔领主问题获得保释令牌；持龙族少主请帖闯入S级规则副本「活体夜市」，冒用西风凉上安身份撞车、用「最终解释权钢笔」篡改规则、保释收服沉睡百年的罪猫BOSS，最终空间锁定彻底清算仇敌。'
        },
        {
            id: 'infinite',
            name: '∞ 未知公路 // 无限盲盒模式',
            desc: '状态：完全未知 · 由AI主脑自主生成全新的天灾、高级合区与诡异规则副本。',
            prompt: '【导演主线引导-无限探索模式】当前已进入原创无限公路阶段：请你作为《公路求生榜一》的末世系统主脑，自主构思全新的公路天灾、高级合区势力博弈、神秘非人NPC商会以及高智商规则类副本。所有危机与破局点请通过环境线索、爆爆播报和NPC对话逐步释放，给{{user}}留出充分的推理与探索空间。保持独孤求败杀伐果断、爱卡Bug的爽剧节奏。'
        }
    ];

    const BLIND_EVENTS = [
        '请立刻通过车载管家「爆爆」拉响系统提示，发布一个限时【公路突发任务】（包含明确目标、时间限制与丰厚奖励，如稀有道具卡或升级核心），但不要直接说出最优解，留给独孤求败与{{user}}商讨探索。',
        '请在公路前方安排偶遇一位神秘的非人原住民NPC（如狐狸家族商队、怪物商人小紫/小绿，或公路垃圾站管事），对方手里藏着看似鸡肋实则暗藏玄机的稀有物品，触发一场博弈或卡漏洞白嫖的趣味互动。',
        '请安排一场突发危机：公屏突然有人悬赏独孤求败的坐标，或者有一伙自以为是的敌对玩家在前方设下埋伏/陷阱，等待独孤求败和{{user}}察觉异常并反杀收割。',
        '请让E66精英小群（灶台小王子、服役少爷、锅得强、孤鹰九号）突然响起紧急消息，有人在探索途中撞见了诡异现象或稀缺资源点，向车内求助或分享关键线索。',
        '请在公路旁刷出一个散发诡异气息的【未知特殊物资箱/废弃站点】，表面看似诱人实则附带某种隐藏的末世规则或小陷阱，等待{{user}}和独孤求败决定是否停车探索。',
        '请让外部天灾气候突然发生异变（如极寒骤降、酸雾弥漫或异变怪物潮逼近），迫使车队必须在有限时间内做出路线抉择或寻找临时庇护点。'
    ];

    const DEFAULT_SETTINGS = {
        stageId: 's2_mine',
        activeDungeon: '',
        activeDungeonRank: '',
        customEvent: '',
        isBlindEvent: false
    };

    function getSTContext() {
        return window.SillyTavern?.getContext ? window.SillyTavern.getContext() : null;
    }

    function isBoundCharacterActive() {
        const ctx = getSTContext();
        if (!ctx) return false;
        const charName = ctx.name2 || ctx.characters?.[ctx.characterId]?.name || '';
        return charName.includes(BOUND_CHAR_KEYWORD);
    }

    function loadSettings() {
        const ctx = getSTContext();
        if (!ctx) return { ...DEFAULT_SETTINGS };
        if (!ctx.extensionSettings[MODULE_NAME]) {
            ctx.extensionSettings[MODULE_NAME] = { ...DEFAULT_SETTINGS };
        }
        return ctx.extensionSettings[MODULE_NAME];
    }

    function saveSettings() {
        const ctx = getSTContext();
        if (ctx?.saveSettingsDebounced) ctx.saveSettingsDebounced();
    }

    function resetFabPosition(el) {
        if (!el) return;
        try { localStorage.removeItem(POS_STORAGE_KEY); } catch (e) {}
        el.style.setProperty('left', 'auto', 'important');
        el.style.setProperty('bottom', 'auto', 'important');
        el.style.setProperty('right', '14px', 'important');
        el.style.setProperty('top', '110px', 'important');
    }

    function syncPromptToST() {
        const ctx = getSTContext();
        if (!ctx?.setExtensionPrompt) return;

        const fab = document.getElementById('gl-dir-fab');
        const extBtn = document.getElementById('gl-dir-ext-btn');
        const overlay = document.getElementById('gl-dir-overlay');

        if (!isBoundCharacterActive()) {
            ctx.setExtensionPrompt(PROMPT_KEY, '', 1, 2);
            if (fab) fab.style.setProperty('display', 'none', 'important');
            if (overlay) overlay.classList.remove('is-open');
            if (extBtn) extBtn.textContent = '【末路求生主脑 v1.5】已绑定独孤求败（休眠中）';
            return;
        }

        if (fab) fab.style.setProperty('display', 'flex', 'important');
        if (extBtn) extBtn.textContent = '打开【末路求生·AI导演主脑 v1.5】（已激活）';

        const settings = loadSettings();
        const parts = [];

        const stage = STORY_STAGES.find(s => s.id === settings.stageId);
        if (stage && stage.prompt) parts.push(stage.prompt);
        if (settings.activeDungeon && settings.activeDungeon.trim()) {
            parts.push(`【当前已秘密载入的盲盒副本企划（严禁一次性剧透全部规则与破局点！请通过场景细节、系统播报与NPC线索让{{user}}和独孤求败一步步探索发现）】\n${settings.activeDungeon.trim()}`);
        }
        if (settings.customEvent && settings.customEvent.trim()) {
            parts.push(`【导演实时剧情指令（请在下一轮回复中自然触发）】\n${settings.customEvent.trim()}`);
        }

        ctx.setExtensionPrompt(PROMPT_KEY, parts.join('\n\n'), 1, 2);
        updateStatusFooter(settings);
    }

    function updateStatusFooter(settings) {
        const el = document.getElementById('gl-dir-status-txt');
        if (!el) return;
        const stage = STORY_STAGES.find(s => s.id === settings.stageId);
        const hasDungeon = settings.activeDungeon ? ' | 盲盒已加密' : '';
        const hasEvent = settings.customEvent ? ' | 有事件' : '';
        el.textContent = `档案:${stage ? stage.id.toUpperCase() : 'NONE'}${hasDungeon}${hasEvent}`;
    }

    function makeDraggable(el, onClickCallback) {
        let isDragging = false;
        let hasMoved = false;
        let startX = 0, startY = 0;
        let origLeft = 0, origTop = 0;

        try {
            const saved = JSON.parse(localStorage.getItem(POS_STORAGE_KEY) || 'null');
            if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
                const maxL = Math.max(8, window.innerWidth - 48);
                const maxT = Math.max(8, window.innerHeight - 80);
                el.style.setProperty('left', Math.min(Math.max(8, saved.left), maxL) + 'px', 'important');
                el.style.setProperty('top', Math.min(Math.max(60, saved.top), maxT) + 'px', 'important');
                el.style.setProperty('right', 'auto', 'important');
                el.style.setProperty('bottom', 'auto', 'important');
            }
        } catch (e) {}

        const onStart = (clientX, clientY) => {
            isDragging = true;
            hasMoved = false;
            const rect = el.getBoundingClientRect();
            startX = clientX;
            startY = clientY;
            origLeft = rect.left;
            origTop = rect.top;
        };

        const onMove = (clientX, clientY) => {
            if (!isDragging) return;
            const dx = clientX - startX;
            const dy = clientY - startY;
            if (Math.abs(dx) > 5 || Math.abs(dy) > 5) hasMoved = true;
            if (!hasMoved) return;
            const maxL = window.innerWidth - el.offsetWidth - 6;
            const maxT = window.innerHeight - el.offsetHeight - 6;
            const newL = Math.min(Math.max(6, origLeft + dx), maxL);
            const newT = Math.min(Math.max(6, origTop + dy), maxT);
            el.style.setProperty('left', newL + 'px', 'important');
            el.style.setProperty('top', newT + 'px', 'important');
            el.style.setProperty('right', 'auto', 'important');
            el.style.setProperty('bottom', 'auto', 'important');
        };

        const onEnd = () => {
            if (!isDragging) return;
            isDragging = false;
            if (hasMoved) {
                const rect = el.getBoundingClientRect();
                try {
                    localStorage.setItem(POS_STORAGE_KEY, JSON.stringify({ left: rect.left, top: rect.top }));
                } catch (e) {}
            } else {
                onClickCallback();
            }
        };

        el.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1) return;
            onStart(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: true });

        el.addEventListener('touchmove', (e) => {
            if (!isDragging || e.touches.length !== 1) return;
            e.preventDefault();
            onMove(e.touches[0].clientX, e.touches[0].clientY);
        }, { passive: false });

        el.addEventListener('touchend', (e) => {
            if (isDragging) {
                e.preventDefault();
                onEnd();
            }
        }, { passive: false });

        el.addEventListener('mousedown', (e) => onStart(e.clientX, e.clientY));
        window.addEventListener('mousemove', (e) => { if (isDragging) onMove(e.clientX, e.clientY); });
        window.addEventListener('mouseup', () => { if (isDragging) onEnd(); });
    }

    function initUI() {
        if (!document.body || document.getElementById('gl-dir-fab')) return;

        // 浅冰蓝磨砂玻璃圆球（柔和不突兀，但浅色背景一眼可见），默认从顶部 110px 定位
        const fab = document.createElement('div');
        fab.id = 'gl-dir-fab';
        fab.title = '按住拖动 / 轻点打开主脑';
        fab.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none;"><polygon points="12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9 12 2"></polygon><circle cx="12" cy="12" r="2.2" fill="#2563eb" stroke="none"></circle></svg>`;
        fab.style.cssText = 'position:fixed !important;right:14px !important;top:110px !important;z-index:2147483646 !important;width:40px !important;height:40px !important;border-radius:50% !important;background:rgba(219,234,254,0.92) !important;backdrop-filter:blur(8px) !important;-webkit-backdrop-filter:blur(8px) !important;border:1.5px solid rgba(37,99,235,0.65) !important;display:none !important;align-items:center !important;justify-content:center !important;cursor:grab !important;box-shadow:0 3px 12px rgba(0,47,167,0.22) !important;user-select:none !important;touch-action:none !important;pointer-events:auto !important;';
        document.documentElement.appendChild(fab);

        const extContainer = document.getElementById('extensions_settings');
        if (extContainer && !document.getElementById('gl-dir-ext-btn')) {
            const extBox = document.createElement('div');
            extBox.id = 'gl-dir-ext-btn';
            extBox.style.cssText = 'margin:8px 0;padding:8px 12px;background:#060b18;border:1px solid #38bdf8;border-radius:6px;color:#e0f2fe;text-align:center;cursor:pointer;font-weight:bold;font-size:12.5px;';
            extBox.textContent = '【末路求生主脑 v1.5】检测绑定角色中...';
            extBox.onclick = () => {
                if (!isBoundCharacterActive()) {
                    alert('当前插件已专属绑定给【独孤求败】，请先进入独孤求败的聊天再打开哦～');
                    return;
                }
                document.getElementById('gl-dir-overlay')?.classList.add('is-open');
            };
            extContainer.prepend(extBox);
        }

        const overlay = document.createElement('div');
        overlay.id = 'gl-dir-overlay';
        overlay.innerHTML = `
            <div id="gl-dir-panel">
                <div class="gl-dir-header">
                    <span class="gl-dir-title">&lt; DIRECTOR_OS // 独孤求败专属</span>
                    <button class="gl-dir-close" id="gl-dir-close-top">关闭 ✕</button>
                </div>

                <div class="gl-dir-tabs">
                    <button class="gl-tab-btn active" data-tab="story">加密主线</button>
                    <button class="gl-tab-btn" data-tab="dungeon">盲盒副本</button>
                    <button class="gl-tab-btn" data-tab="director">导演事件</button>
                </div>

                <div class="gl-dir-content">
                    <div class="gl-tab-pane active" id="gl-pane-story">
                        <div style="font-size:11px;color:#7dd3fc;">主线内容已开启防剧透加密，选中后仅在后台引导AI推进：</div>
                        <div id="gl-stage-list" style="display:flex;flex-direction:column;gap:8px;"></div>
                    </div>

                    <div class="gl-tab-pane" id="gl-pane-dungeon">
                        <div style="font-size:11px;color:#7dd3fc;">AI将在后台秘密构思新副本（含规则与隐藏破局点）并直接加密载入：</div>
                        <div class="gl-row">
                            <select id="gl-dg-rank" class="gl-select" style="width:48%;">
                                <option value="随机未知等级（B级到S级之间随机）" selected>随机盲盒等级</option>
                                <option value="B级（常规搜刮/轻度危机）">B级 · 轻度危机</option>
                                <option value="A级（高死亡率/限时逃生）">A级 · 限时逃生</option>
                                <option value="S级（诡异规则/百年BOSS）">S级 · 规则诡异</option>
                                <option value="SS级（合区淘汰/顶级势力混战）">SS级 · 合区混战</option>
                            </select>
                            <button class="gl-btn" id="gl-dg-gen-btn">生成并加密载入</button>
                        </div>

                        <div id="gl-dg-sealed-card" style="padding:12px;background:rgba(0,47,167,0.22);border:1px dashed rgba(56,189,248,0.55);border-radius:4px;font-family:'Courier New',monospace;font-size:11.5px;color:#bae6fd;line-height:1.6;">
                            [ STATUS: EMPTY ]<br>当前未载入盲盒副本。点击上方按钮即可秘密生成。
                        </div>

                        <div class="gl-row">
                            <button class="gl-btn gl-btn-danger" id="gl-dg-clear-btn">清空当前副本（通关后点我）</button>
                        </div>

                        <details style="margin-top:4px;border:1px solid rgba(96,165,250,0.25);padding:6px 9px;background:rgba(4,9,20,0.75);">
                            <summary style="cursor:pointer;font-size:11px;color:#64748b;user-select:none;">防卡死紧急解密（慎点，含剧透）</summary>
                            <textarea id="gl-dg-text" class="gl-textarea" style="margin-top:8px;min-height:85px;" placeholder="这里仅在需要手动查看或修改时使用..."></textarea>
                            <button class="gl-btn gl-btn-sub" id="gl-dg-save-edit" style="margin-top:6px;width:100%;">保存手动修改</button>
                        </details>
                    </div>

                    <div class="gl-tab-pane" id="gl-pane-director">
                        <div style="font-size:11px;color:#7dd3fc;">不想自己想剧情？点一下随机盲盒，下一轮直接触发未知事件：</div>
                        <button class="gl-btn" id="gl-act-blind" style="padding:11px;">触发 1 个未知盲盒事件（防剧透）</button>

                        <div id="gl-dir-blind-status" style="padding:9px 10px;background:rgba(10,18,38,0.8);border-left:3px solid #38bdf8;font-size:11.5px;color:#93c5fd;">
                            当前无待触发事件。
                        </div>

                        <div style="font-size:11px;color:#64748b;margin-top:4px;">或者手动输入你想暗中安排的剧情：</div>
                        <textarea id="gl-dir-custom" class="gl-textarea" style="min-height:65px;" placeholder="选填：如果你有具体想玩的点子，可以直接写在这里..."></textarea>
                        <div class="gl-row">
                            <button class="gl-btn gl-btn-sub" id="gl-dir-apply-btn">生效手动指令</button>
                            <button class="gl-btn gl-btn-danger" id="gl-dir-clear-btn" style="flex:0.5;">清除事件</button>
                        </div>
                    </div>
                </div>

                <div class="gl-dir-status">
                    <span id="gl-dir-status-txt">SYNC: READY</span>
                    <div style="display:flex;gap:6px;">
                        <button class="gl-dir-close" id="gl-dir-reset-pos" style="background:rgba(56,189,248,0.18);border-color:#38bdf8;color:#bae6fd;">找回小球</button>
                        <button class="gl-dir-close" id="gl-dir-close-bottom">收起</button>
                    </div>
                </div>
            </div>
        `;
        document.documentElement.appendChild(overlay);

        const settings = loadSettings();
        const stageList = document.getElementById('gl-stage-list');
        const dgText = document.getElementById('gl-dg-text');
        const dgSealedCard = document.getElementById('gl-dg-sealed-card');
        const customText = document.getElementById('gl-dir-custom');
        const blindStatus = document.getElementById('gl-dir-blind-status');

        function renderStages() {
            stageList.innerHTML = '';
            STORY_STAGES.forEach(st => {
                const div = document.createElement('div');
                div.className = 'gl-stage-item' + (settings.stageId === st.id ? ' selected' : '');
                div.innerHTML = `<div class="gl-stage-name">${st.name}</div><div class="gl-stage-desc">${st.desc}</div>`;
                div.onclick = () => {
                    settings.stageId = st.id;
                    saveSettings();
                    renderStages();
                    syncPromptToST();
                };
                stageList.appendChild(div);
            });
        }

        function renderDungeonCard() {
            dgText.value = settings.activeDungeon || '';
            if (settings.activeDungeon && settings.activeDungeon.trim()) {
                dgSealedCard.innerHTML = `<span style="color:#38bdf8;font-weight:bold;">[ ENCRYPTED // 盲盒副本已秘密载入 ]</span><br>危险评级：${settings.activeDungeonRank || '未知'}<br>规则、BOSS与破局点已全面隐藏。<br>直接回到聊天界面发消息，爆爆就会拉响传送警报～`;
            } else {
                dgSealedCard.innerHTML = `[ STATUS: EMPTY ]<br>当前未载入盲盒副本。点击上方按钮即可秘密生成。`;
            }
        }

        function renderEventStatus() {
            if (!settings.customEvent) {
                blindStatus.textContent = '当前无待触发事件。';
                customText.value = '';
            } else if (settings.isBlindEvent) {
                blindStatus.innerHTML = '<span style="color:#38bdf8;font-weight:bold;">[ 盲盒事件已装填 ]</span> 已向后台秘密注入 1 个未知事件，发消息即可遭遇！';
                customText.value = '';
            } else {
                blindStatus.innerHTML = '<span style="color:#38bdf8;font-weight:bold;">[ 手动指令已生效 ]</span> 将在下一轮回复中触发。';
                customText.value = settings.customEvent;
            }
        }

        renderStages();
        renderDungeonCard();
        renderEventStatus();

        const closePanel = () => overlay.classList.remove('is-open');
        makeDraggable(fab, () => overlay.classList.add('is-open'));
        document.getElementById('gl-dir-close-top').onclick = closePanel;
        document.getElementById('gl-dir-close-bottom').onclick = closePanel;
        document.getElementById('gl-dir-reset-pos').onclick = () => {
            resetFabPosition(fab);
            closePanel();
        };
        overlay.onclick = (e) => { if (e.target === overlay) closePanel(); };

        overlay.querySelectorAll('.gl-tab-btn').forEach(btn => {
            btn.onclick = () => {
                overlay.querySelectorAll('.gl-tab-btn').forEach(b => b.classList.remove('active'));
                overlay.querySelectorAll('.gl-tab-pane').forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById(`gl-pane-${btn.dataset.tab}`).classList.add('active');
            };
        });

        const genBtn = document.getElementById('gl-dg-gen-btn');
        genBtn.onclick = async () => {
            const ctx = getSTContext();
            if (!ctx?.generateQuietPrompt) {
                alert('当前酒馆版本暂不支持静默生成哦～');
                return;
            }
            const rank = document.getElementById('gl-dg-rank').value;
            genBtn.disabled = true;
            genBtn.textContent = '加密构思中...';
            try {
                const reqPrompt = `请你作为末世短剧《公路求生榜一》的副本策划，秘密设计一个全新的【${rank}】公路求生副本。要求契合男主独孤求败（废品回收职业、冷静腹黑、爱卡规则Bug）与辅助天赋队友的风格。请简明输出以下5项（总字数300字内）：\n1. 副本名称与背景\n2. 核心诡异规则（2-3条）\n3. 隐藏的卡Bug破局点\n4. 潜在敌对玩家或BOSS\n5. 通关稀有奖励`;
                const res = await ctx.generateQuietPrompt({ quietPrompt: reqPrompt });
                if (res) {
                    settings.activeDungeon = res.trim();
                    settings.activeDungeonRank = rank.split('（')[0];
                    saveSettings();
                    renderDungeonCard();
                    syncPromptToST();
                }
            } catch (err) {
                alert('构思失败，请检查API是否已连接：' + err.message);
            } finally {
                genBtn.disabled = false;
                genBtn.textContent = '生成并加密载入';
            }
        };

        document.getElementById('gl-dg-clear-btn').onclick = () => {
            settings.activeDungeon = '';
            settings.activeDungeonRank = '';
            saveSettings();
            renderDungeonCard();
            syncPromptToST();
        };

        document.getElementById('gl-dg-save-edit').onclick = () => {
            settings.activeDungeon = dgText.value.trim();
            settings.activeDungeonRank = '手动编辑';
            saveSettings();
            renderDungeonCard();
            syncPromptToST();
            alert('已保存并重新载入！');
        };

        document.getElementById('gl-act-blind').onclick = () => {
            const picked = BLIND_EVENTS[Math.floor(Math.random() * BLIND_EVENTS.length)];
            settings.customEvent = picked;
            settings.isBlindEvent = true;
            saveSettings();
            renderEventStatus();
            syncPromptToST();
        };

        document.getElementById('gl-dir-apply-btn').onclick = () => {
            const val = customText.value.trim();
            if (!val) return;
            settings.customEvent = val;
            settings.isBlindEvent = false;
            saveSettings();
            renderEventStatus();
            syncPromptToST();
        };

        document.getElementById('gl-dir-clear-btn').onclick = () => {
            settings.customEvent = '';
            settings.isBlindEvent = false;
            saveSettings();
            renderEventStatus();
            syncPromptToST();
        };

        const ctx = getSTContext();
        if (ctx?.eventSource && ctx?.event_types?.CHAT_CHANGED) {
            ctx.eventSource.on(ctx.event_types.CHAT_CHANGED, syncPromptToST);
        }
        setInterval(syncPromptToST, 1500);

        syncPromptToST();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUI);
    } else {
        initUI();
    }
    setTimeout(initUI, 1200);
    setTimeout(initUI, 3000);
})();
