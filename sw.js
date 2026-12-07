<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <meta name="theme-color" content="#121212">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <title>ADMIN</title>
    
    <link rel="apple-touch-icon" href="icon-mark.png?v=1005">
    <link rel="icon" type="image/png" href="icon-mark.png?v=1005">

    <style>
        :root {
            --c-mark: #2979ff;
            --c-run: #ffab00;
            --c-tow: #ff1744;
            --c-admin: #ab47bc;
            --c-yard: #00b0ff;
            --c-rel: #00e676;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        
        body { 
            background: #121212; 
            color: #fff; 
            min-height: 100vh; 
            padding: 12px; 
            padding-top: max(16px, env(safe-area-inset-top));
            padding-bottom: max(40px, env(safe-area-inset-bottom));
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .header-box { display: flex; align-items: center; justify-content: center; position: relative; width: 100%; max-width: 440px; margin: 0 auto 12px auto; flex-shrink: 0; }
        .header-box h1 { margin: 0; font-size: 38px; font-weight: 900; color: var(--c-admin); letter-spacing: 2px; text-align: center; line-height: 1.2; padding-top: 4px; }
        .icon-btn { position: absolute; right: 0; background: #2a2a2a; border: 1px solid #444; border-radius: 10px; font-size: 18px; width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #fff; }
        .icon-btn:active { transform: scale(0.92); }

        .nav-grid-3x2 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: 100%; max-width: 440px; margin: 0 auto 12px auto; flex-shrink: 0; }
        .nav-tile { height: 38px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 900; text-decoration: none; color: #000; text-transform: uppercase; letter-spacing: 0.5px; }
        .nav-tile:active { transform: scale(0.96); }
        .t-mark  { background: var(--c-mark); color: #fff; }
        .t-run   { background: var(--c-run); color: #000; }
        .t-tow   { background: var(--c-tow); color: #fff; }
        .t-admin { background: var(--c-admin); color: #fff; box-shadow: 0 0 0 2px #fff; }
        .t-yard  { background: var(--c-yard); color: #000; }
        .t-rel   { background: var(--c-rel); color: #000; }

        .sub-nav-bar { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; width: 100%; max-width: 440px; margin: 0 auto 12px auto; flex-shrink: 0; }
        .sub-tab { height: 42px; border: 1px solid #333; border-radius: 8px; background: #1e1e1e; color: #888; font-size: 13px; font-weight: 900; cursor: pointer; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.15s; display: flex; align-items: center; justify-content: center; gap: 5px; }
        .sub-tab:active { transform: scale(0.96); }
        .sub-tab.active { background: var(--c-admin); color: #fff; border-color: #fff; box-shadow: 0 0 0 1px #fff; }

        .search-bar-wrap { width: 100%; max-width: 440px; margin: 0 auto 10px auto; display: flex; gap: 8px; flex-shrink: 0; }
        .search-input { flex: 1; height: 44px; background: #1e1e1e; border: 1px solid #333; border-radius: 10px; padding: 0 12px; color: #fff; font-size: 14px; font-weight: 700; outline: none; }
        .search-input::placeholder { color: #888888; opacity: 1; }
        .search-input:focus { border-color: var(--c-admin); }

        .arch-card { background: #1e1e1e; border: 1px solid #333; border-left: 5px solid #00b0ff; border-radius: 12px; padding: 14px; display: flex; justify-content: space-between; align-items: center; gap: 10px; text-decoration: none; color: #fff; cursor: pointer; }
        .arch-card:active { transform: scale(0.98); background: #262626; }
        .arch-info { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; }
        .arch-top { display: flex; align-items: baseline; gap: 8px; }
        .arch-rego { font-family: monospace; font-size: 22px; font-weight: 900; color: #fff; }
        .arch-prop { font-size: 12px; font-weight: 900; color: #ffab00; text-transform: uppercase; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .arch-meta { font-size: 11px; color: #aaa; font-weight: 700; }
        .arch-folder-pill { background: #00b0ff; color: #000; font-size: 11px; font-weight: 900; padding: 8px 12px; border-radius: 8px; text-transform: uppercase; white-space: nowrap; flex-shrink: 0; }
        .arch-folder-pill.no-folder { background: #333; color: #777; }
        .btn-action-primary { height: 44px; padding: 0 16px; background: #00e676; color: #000; border: none; border-radius: 10px; font-weight: 900; font-size: 12px; cursor: pointer; text-transform: uppercase; white-space: nowrap; }
        
        .list-container { width: 100%; max-width: 440px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; flex: 1; overflow-y: auto; padding-bottom: 20px; }

        .pass-group-tile { background: #1e1e1e; border: 1px solid #333; border-radius: 12px; padding: 14px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
        .pass-group-name { font-size: 16px; font-weight: 900; color: #fff; text-transform: uppercase; }
        .pass-group-count { background: #2979ff; color: #fff; font-size: 14px; font-weight: 900; padding: 4px 12px; border-radius: 8px; }

        .pass-detail-card { background: #1e1e1e; border: 1px solid #333; border-left: 5px solid #ab47bc; border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 6px; cursor: pointer; }
        .pd-row-top { display: flex; justify-content: space-between; align-items: center; }
        .pd-rego { font-family: monospace; font-size: 22px; font-weight: 900; color: #fff; }
        .pd-exp { font-size: 13px; font-weight: 900; color: #ffab00; background: #2a2212; padding: 4px 8px; border-radius: 6px; }
        .pd-origin { font-size: 11px; color: #aaa; font-weight: 700; text-transform: uppercase; margin-top: 4px; }
        .btn-back { background: #2a2a2a; border: 1px solid #444; color: #ffab00; padding: 8px 16px; border-radius: 10px; font-weight: 900; font-size: 12px; cursor: pointer; align-self: flex-start; margin-bottom: 4px; text-transform: uppercase; }

        .prop-tile { border-radius: 12px; padding: 14px; cursor: pointer; display: flex; flex-direction: column; gap: 4px; border: none; transition: transform 0.1s ease; }
        .prop-tile:active { transform: scale(0.98); }
        .tile-green { background: #00e676; color: #000; box-shadow: 0 4px 12px rgba(0, 230, 118, 0.25); }
        .tile-green .prop-tile-name { color: #000; font-weight: 950; }
        .tile-green .prop-tile-addr { color: #1a1a1a; font-weight: 700; }
        .tile-orange { background: #ffab00; color: #000; box-shadow: 0 4px 12px rgba(255, 171, 0, 0.25); }
        .tile-orange .prop-tile-name { color: #000; font-weight: 950; }
        .tile-orange .prop-tile-addr { color: #222; font-weight: 700; }
        .tile-red { background: #ff1744; color: #fff; box-shadow: 0 4px 12px rgba(255, 23, 68, 0.3); }
        .tile-red .prop-tile-name { color: #fff; font-weight: 950; }
        .tile-red .prop-tile-addr { color: #f0f0f0; font-weight: 700; }
        .prop-tile-name { font-size: 17px; text-transform: uppercase; letter-spacing: 0.5px; }
        .prop-tile-addr { font-size: 12px; }

        .btn-view-consent { display: flex; align-items: center; justify-content: center; height: 44px; background: #00b0ff; color: #000; font-weight: 900; font-size: 13px; border-radius: 8px; text-decoration: none; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
        .btn-view-consent:active { transform: scale(0.98); }

        .modal-sheet { display: none; position: fixed; inset: 0; background: #121212; z-index: 9999; flex-direction: column; }
        .modal-header { display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #1e1e1e; border-bottom: 1px solid #333; flex-shrink: 0; padding-top: max(16px, env(safe-area-inset-top)); }
        .modal-title { font-size: 16px; font-weight: 900; color: var(--c-admin); text-transform: uppercase; }
        .btn-close { background: none; border: none; font-size: 24px; color: #aaa; cursor: pointer; line-height: 1; }
        .modal-body { flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch; padding: 16px; display: flex; flex-direction: column; gap: 12px; padding-bottom: max(20px, env(safe-area-inset-bottom)); }
        
        .f-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
        .f-label { font-size: 11px; font-weight: 900; color: #888; text-transform: uppercase; letter-spacing: 0.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .f-label.req-lbl { color: #ffab00; }
        .f-label.req-lbl.valid-lbl { color: #00e676; }
        .f-input { width: 100%; height: 44px; background: #242424; border: 1px solid #444; border-radius: 8px; padding: 0 12px; color: #fff; font-size: 15px; font-weight: 700; outline: none; transition: border-color 0.15s, box-shadow 0.15s; }
        .f-input::placeholder { color: #777; font-weight: 600; }
        .f-input:focus { border-color: var(--c-admin); }
        .f-input.field-missing { border: 2px solid #ffab00; background: #262116; }
        .f-input.field-valid { border: 1.5px solid #00e676; background: #1b261f; }
        .f-rego { font-family: monospace; font-size: 20px; text-transform: uppercase; }

        /* Native Mobile Calendar Date Picker Styling */
        .f-date { color-scheme: dark; -webkit-appearance: none; appearance: none; display: flex; align-items: center; font-size: 14px; padding: 0 10px; }
        .f-date::-webkit-date-and-time-value { text-align: left; margin: 0; }
        .date-empty-wrap { position: relative; width: 100%; }
        .date-empty-hint { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #777; font-size: 14px; font-weight: 600; pointer-events: none; }
        .f-date.is-empty::-webkit-datetime-edit { color: transparent; }
        .f-date:focus.is-empty::-webkit-datetime-edit { color: #fff; }
        .f-date:focus + .date-empty-hint { display: none; }

        .modal-footer { padding: 16px; background: #1e1e1e; border-top: 1px solid #333; display: flex; gap: 8px; flex-shrink: 0; padding-bottom: max(16px, env(safe-area-inset-bottom)); }
        .btn-cancel-modal { flex: 1; height: 48px; background: #333; border: none; color: #fff; font-weight: 900; border-radius: 8px; cursor: pointer; text-transform: uppercase; }
        .btn-submit-modal { flex: 2; height: 48px; background: #00e676; border: none; color: #000; font-weight: 900; border-radius: 8px; cursor: pointer; text-transform: uppercase; font-size: 15px; }

        .tc-card { width: 100%; max-width: 440px; margin: 0 auto; background: #1e1e1e; border: 1px solid #333; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; gap: 12px; }
        .tc-official-banner { background: #16222f; border: 1px solid #2979ff; border-radius: 10px; padding: 10px 12px; }
        .tc-official-banner .qld-tag { font-size: 10px; font-weight: 900; color: #64b5f6; text-transform: uppercase; letter-spacing: 1px; }
        .tc-official-banner .form-heading { font-size: 16px; font-weight: 900; color: #fff; margin: 2px 0; }
        .tc-official-banner .leg-ref { font-size: 11px; color: #bbb; font-weight: 700; }
        .tc-section-hdr { font-size: 12px; font-weight: 900; color: var(--c-admin); text-transform: uppercase; letter-spacing: 0.8px; border-bottom: 1px solid #333; padding-bottom: 4px; margin-top: 4px; }
        .tc-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .tc-decl-box { background: #161616; border: 1px solid #333; border-radius: 8px; padding: 10px; font-size: 12px; color: #ddd; font-weight: 700; line-height: 1.4; }
        .tc-privacy-box { background: #161616; border: 1px solid #2c2c2c; border-radius: 8px; padding: 10px; font-size: 10px; color: #888; line-height: 1.4; }

        .sig-block { display: flex; flex-direction: column; gap: 6px; margin-top: 2px; transition: opacity 0.2s; }
        .sig-block.sig-disabled { opacity: 0.38; pointer-events: none; }
        .sig-canvas-wrap { position: relative; width: 100%; height: 150px; background: #ffffff; border: 2px solid #555; border-radius: 10px; overflow: hidden; touch-action: none; }
        .sig-canvas-wrap.locked { border: 3px solid #00e676; background: #f2fff7; }
        .sig-canvas { width: 100%; height: 100%; display: block; cursor: crosshair; }
        .sig-placeholder { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; text-align: center; padding: 0 14px; color: #888; font-size: 12px; font-weight: 800; pointer-events: none; text-transform: uppercase; letter-spacing: 0.8px; }
        .sig-lock-badge { display: none; position: absolute; top: 8px; right: 8px; background: #00e676; color: #000; font-size: 10px; font-weight: 900; padding: 3px 8px; border-radius: 6px; text-transform: uppercase; pointer-events: none; }
        .sig-canvas-wrap.locked .sig-lock-badge { display: block; }
        .sig-btn-row { display: flex; gap: 8px; }
        .btn-sig-clear { flex: 1; height: 42px; background: #2c2c2c; border: 1px solid #444; color: #fff; font-weight: 900; font-size: 12px; border-radius: 8px; cursor: pointer; text-transform: uppercase; }
        .btn-sig-confirm { flex: 2; height: 42px; background: #2979ff; border: none; color: #fff; font-weight: 900; font-size: 12px; border-radius: 8px; cursor: pointer; text-transform: uppercase; }
        .btn-sig-confirm.confirmed { background: #00e676; color: #000; }

        .btn-tc-submit { width: 100%; height: 54px; background: #00e676; color: #000; border: none; border-radius: 12px; font-size: 15px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.5px; cursor: pointer; margin-top: 6px; box-shadow: 0 4px 14px rgba(0, 230, 118, 0.3); transition: opacity 0.2s; }
        .btn-tc-submit:disabled { opacity: 0.32; cursor: not-allowed; box-shadow: none; }

        .loading-box { text-align: center; padding: 30px; color: #888; font-weight: 800; font-size: 14px; }
        .wrapper { width: 100%; display: flex; flex-direction: column; flex: 1; }
    </style>
</head>
<body>

<div class="header-box">
    <h1>ADMIN</h1>
    <div class="icon-btn" onclick="refreshActiveTab()">🔄</div>
</div>

<div class="nav-grid-3x2">
    <a href="mark.html" class="nav-tile t-mark">MARK</a>
    <a href="run.html" class="nav-tile t-run">RUN</a>
    <a href="tow.html" class="nav-tile t-tow">TOW</a>
    <a href="admin.html" class="nav-tile t-admin">ADMIN</a>
    <a href="yard.html" class="nav-tile t-yard">YARD</a>
    <a href="release.html" class="nav-tile t-rel">REL</a>
</div>

<div class="sub-nav-bar">
    <button class="sub-tab active" id="tabBtnPasses" onclick="switchAdminTab('passes')">🎫 PASS (<span id="lblPassCount">0</span>)</button>
    <button class="sub-tab" id="tabBtnProps" onclick="switchAdminTab('props')">🏢 PROP (<span id="lblPropCount">0</span>)</button>
    <button class="sub-tab" id="tabBtnArch" onclick="switchAdminTab('arch')">📁 ARCH (<span id="lblArchCount">0</span>)</button>
    <button class="sub-tab" id="tabBtnTowCon" onclick="switchAdminTab('towcon')">📝 TOW CON</button>
</div>

<div id="viewPasses" class="wrapper" style="display:flex;">
    <div class="search-bar-wrap">
        <input type="text" id="passSearch" class="search-input" placeholder="Search plate or property..." oninput="filterPassList()">
        <button class="btn-action-primary" onclick="openIssuePassModal()">➕ ISSUE PASS</button>
    </div>
    <div class="list-container" id="passList">
        <div class="loading-box">Loading active passes...</div>
    </div>
</div>

<div id="viewProps" class="wrapper" style="display:none;">
    <div class="search-bar-wrap">
        <input type="text" id="propSearch" class="search-input" placeholder="Search property name..." oninput="filterPropList()">
        <button class="btn-action-primary" onclick="openPropertyDetail(-1)">➕ NEW PROPERTY</button>
    </div>
    <div class="list-container" id="propList">
        <div class="loading-box">Loading properties...</div>
    </div>
</div>

<div id="viewArch" class="wrapper" style="display:none;">
    <div class="search-bar-wrap">
        <input type="text" id="archSearch" class="search-input" placeholder="Search REGO" oninput="filterArchiveList()" autocomplete="off" autocorrect="off" spellcheck="false">
    </div>
    <div class="list-container" id="archList">
        <div class="loading-box">Loading release archive...</div>
    </div>
</div>

<!-- ==================== VIEW 4: TOW CONSENT FORM (TMR F5209) ==================== -->
<div id="viewTowCon" class="wrapper" style="display:none;">
    <div class="tc-card">
        <div class="tc-official-banner">
            <div class="qld-tag">Queensland Government • Form F5209 V01 May 2026</div>
            <div class="form-heading">Private Property Towing Consent</div>
            <div class="leg-ref">Tow Truck Act 2023 • Tow Truck Regulation 2024</div>
        </div>

        <div class="tc-section-hdr">Consent Details</div>

        <div class="tc-row-2">
            <div class="f-field">
                <label class="f-label">Effective Date</label>
                <input type="date" id="tcEffectiveDate" class="f-input f-date" onchange="validateTowConsent()">
            </div>
            <div class="f-field">
                <label class="f-label">Expiry Date</label>
                <div class="date-empty-wrap">
                    <input type="date" id="tcExpiryDate" class="f-input f-date is-empty" onchange="syncDateEmptyState(this)" oninput="syncDateEmptyState(this)">
                    <span class="date-empty-hint" id="hintExpiryDate">Open Ended</span>
                </div>
            </div>
        </div>

        <div class="f-field">
            <label class="f-label req-lbl" id="lblComplexName">Property Name *</label>
            <input type="text" id="tcComplexName" class="f-input field-missing" placeholder="Complex / Company Name" oninput="validateTowConsent()">
        </div>

        <div class="f-field">
            <label class="f-label req-lbl" id="lblPropAddress">Private Property Address Consent Applies *</label>
            <input type="text" id="tcPropAddress" class="f-input field-missing" placeholder="e.g. 33 George Street, Southport QLD 4215" oninput="validateTowConsent()">
        </div>

        <div class="tc-section-hdr">Declaration & Signature</div>

        <div class="tc-decl-box">
            I declare that the information on this form is true and correct.
        </div>

        <div class="f-field">
            <label class="f-label req-lbl" id="lblOwnerRepName">Owner / Occupier Rep Name *</label>
            <input type="text" id="tcOwnerRepName" class="f-input field-missing" placeholder="Full Name & Title" oninput="validateTowConsent()">
        </div>

        <div class="f-field">
            <label class="f-label req-lbl" id="lblOwnerPhone">MOBILE *</label>
            <input type="tel" id="tcOwnerPhone" class="f-input field-missing" placeholder="e.g. 0412 345 678" oninput="validateTowConsent()">
        </div>

        <div class="sig-block sig-disabled" id="ownerSigBlock">
            <label class="f-label req-lbl" id="lblOwnerSig">Private Property Owner / Occupier Rep Signature *</label>
            <div class="sig-canvas-wrap" id="wrapOwnerSig">
                <canvas id="ownerSigCanvas" class="sig-canvas"></canvas>
                <div class="sig-placeholder" id="phOwnerSig">Complete mandatory fields above to unlock signature</div>
                <div class="sig-lock-badge">✔ LOCKED</div>
            </div>
            <div class="sig-btn-row">
                <button type="button" class="btn-sig-clear" onclick="clearSigPad('owner')">CLEAR</button>
                <button type="button" class="btn-sig-confirm" id="btnConfirmOwnerSig" onclick="confirmSigPad('owner')">CONFIRM SIGNATURE ✔</button>
            </div>
        </div>

        <div class="tc-privacy-box">
            <strong>Privacy Statement:</strong> The Department of Transport and Main Roads (TMR) collects your information for the purpose of monitoring Private Property Consent forms, which tow truck operator accreditation holders must use to provide evidence that they have a contract with a private property owner or occupier to tow vehicles from their premises on their behalf. This information is authorised by section 12 and section 115 of the <em>Tow Truck Act 2023</em> and section 55 of the <em>Tow Truck Regulation 2024</em>. Form F5209 V01 May 2026 — TMR Corporate Forms.
        </div>

        <button type="button" id="btnSubmitTowCon" class="btn-tc-submit" onclick="submitTowConsentForm()" disabled>GENERATE PDF, SMS & EMAIL ✔</button>
    </div>
</div>

<div id="passModal" class="modal-sheet">
    <div class="modal-header">
        <div class="modal-title" id="passModalTitle">ISSUE VISITOR PASS</div>
        <button class="btn-close" onclick="closeModal('passModal')">✕</button>
    </div>
    <form class="modal-body" onsubmit="submitPassForm(event)">
        <input type="hidden" id="pRowIdx">
        <div class="f-field">
            <label class="f-label">Property</label>
            <select id="pProperty" class="f-input" required></select>
        </div>
        <div class="f-field">
            <label class="f-label">Vehicle Registration</label>
            <input type="text" id="pRego" class="f-input f-rego" placeholder="e.g. 790WSY" required>
        </div>
        <div class="f-field">
            <label class="f-label">Duration</label>
            <select id="pDuration" class="f-input">
                <option value="1">1 Day</option>
                <option value="2">2 Days</option>
                <option value="3">3 Days</option>
                <option value="7">7 Days (1 Week)</option>
                <option value="14">14 Days (2 Weeks)</option>
                <option value="30">30 Days (1 Month)</option>
            </select>
        </div>
        <div class="f-field">
            <label class="f-label">Notes (Origin / Bay / Name)</label>
            <input type="text" id="pNotes" class="f-input" placeholder="e.g. Unit 302 / Bay 4">
        </div>
    </form>
    <div class="modal-footer">
        <button type="button" class="btn-cancel-modal" onclick="closeModal('passModal')">Cancel</button>
        <button type="submit" id="btnSavePass" class="btn-submit-modal" onclick="document.querySelector('#passModal form').requestSubmit()">CONFIRM PASS ✔</button>
    </div>
</div>

<div id="propModal" class="modal-sheet">
    <div class="modal-header">
        <div class="modal-title" id="propModalTitle">EDIT PROPERTY</div>
        <button class="btn-close" onclick="closeModal('propModal')">✕</button>
    </div>
    <div class="modal-body" id="propFormFields"></div>
    <div class="modal-footer">
        <button type="button" class="btn-cancel-modal" onclick="closeModal('propModal')">Cancel</button>
        <button type="button" id="btnSaveProp" class="btn-submit-modal" onclick="submitPropertyForm()">SAVE PROPERTY ✔</button>
    </div>
</div>

<script>
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzoWD84FAwprSdWAZlm4YeyjU9ps3kTW_XXN_QMkTJxvm-LMrnFIZ2RzDLDShbV5ATK8g/exec";
    if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(() => {}); }

    let activeTab = "passes";
    let passesCache = [];
    let propertiesCache = [];
    let archiveCache = [];
    let propHeaders = [];
    let currentPropRowIdx = null;
    let activePropFilter = null;

    const sigState = {
        owner: { canvas: null, ctx: null, drawing: false, hasInk: false, locked: false }
    };

    function getTodayISO() {
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    }

    function getTodayAU() {
        const now = new Date();
        const dd = String(now.getDate()).padStart(2, '0');
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const yyyy = now.getFullYear();
        return `${dd}/${mm}/${yyyy}`;
    }

    function syncDateEmptyState(el) {
        if (!el) return;
        const empty = !el.value;
        el.classList.toggle('is-empty', empty);
        const hint = document.getElementById('hintExpiryDate');
        if (hint) hint.style.display = empty ? 'block' : 'none';
    }

    window.addEventListener('load', () => {
        try {
            const cachedProps = JSON.parse(localStorage.getItem('cached_properties_rows') || '[]');
            if (Array.isArray(cachedProps) && cachedProps.length > 0) {
                propertiesCache = cachedProps;
                document.getElementById('lblPropCount').innerText = cachedProps.length;
            }
            const cachedArch = JSON.parse(localStorage.getItem('cached_release_archive') || '[]');
            if (Array.isArray(cachedArch) && cachedArch.length > 0) {
                archiveCache = cachedArch;
                document.getElementById('lblArchCount').innerText = cachedArch.length;
            }
        } catch(e) {}

        initTowConsentDefaults();

        const params = new URLSearchParams(window.location.search);
        const t = (params.get('tab') || '').toLowerCase();
        if (t === 'props' || t === 'properties') {
            switchAdminTab('props');
        } else if (t === 'arch' || t === 'archive') {
            switchAdminTab('arch');
        } else if (t === 'towcon' || t === 'consent') {
            switchAdminTab('towcon');
        } else {
            loadPasses();
            loadPropertiesData(true);
            loadPropertiesDropdown();
        }
    });

    function switchAdminTab(tab) {
        activeTab = tab;
        document.getElementById('tabBtnPasses').classList.toggle('active', tab === 'passes');
        document.getElementById('tabBtnProps').classList.toggle('active', tab === 'props');
        document.getElementById('tabBtnArch').classList.toggle('active', tab === 'arch');
        document.getElementById('tabBtnTowCon').classList.toggle('active', tab === 'towcon');

        document.getElementById('viewPasses').style.display = tab === 'passes' ? 'flex' : 'none';
        document.getElementById('viewProps').style.display = tab === 'props' ? 'flex' : 'none';
        document.getElementById('viewArch').style.display = tab === 'arch' ? 'flex' : 'none';
        document.getElementById('viewTowCon').style.display = tab === 'towcon' ? 'flex' : 'none';

        if (tab === 'passes') {
            loadPasses();
        } else if (tab === 'props') {
            loadPropertiesData(false);
        } else if (tab === 'arch') {
            loadReleaseArchive();
            setTimeout(() => {
                const inp = document.getElementById('archSearch');
                if (inp) inp.focus();
            }, 100);
        } else if (tab === 'towcon') {
            setTimeout(() => {
                resizeSigCanvas('owner');
                validateTowConsent();
            }, 50);
        }
    }

    function refreshActiveTab() {
        if (activeTab === 'passes') loadPasses();
        else if (activeTab === 'props') loadPropertiesData(false);
        else if (activeTab === 'arch') loadReleaseArchive();
        else if (activeTab === 'towcon') {
            if (confirm("Reset Tow Consent form to today's defaults?")) {
                initTowConsentDefaults();
            }
        }
    }

    function closeModal(id) {
        document.getElementById(id).style.display = 'none';
    }

    /* ==================== TOW CONSENT CONTROLLER ==================== */
    function initTowConsentDefaults() {
        document.getElementById('tcEffectiveDate').value = getTodayISO();
        const expEl = document.getElementById('tcExpiryDate');
        expEl.value = "";
        syncDateEmptyState(expEl);

        document.getElementById('tcComplexName').value = "";
        document.getElementById('tcPropAddress').value = "";
        document.getElementById('tcOwnerRepName').value = "";
        document.getElementById('tcOwnerPhone').value = "";

        setupSigPad('owner', 'ownerSigCanvas');
        clearSigPad('owner');
        validateTowConsent();
    }

    function validateTowConsent() {
        const effEl = document.getElementById('tcEffectiveDate');
        if (effEl && !effEl.value) {
            effEl.value = getTodayISO();
        }

        const reqPairs = [
            { inp: 'tcComplexName',  lbl: 'lblComplexName' },
            { inp: 'tcPropAddress',  lbl: 'lblPropAddress' },
            { inp: 'tcOwnerRepName', lbl: 'lblOwnerRepName' },
            { inp: 'tcOwnerPhone',   lbl: 'lblOwnerPhone' }
        ];

        let allTextPopulated = true;

        reqPairs.forEach(pair => {
            const el = document.getElementById(pair.inp);
            const lb = document.getElementById(pair.lbl);
            const ok = el && el.value.trim().length > 0;
            if (!ok) allTextPopulated = false;

            if (el) {
                el.classList.toggle('field-missing', !ok);
                el.classList.toggle('field-valid', ok);
            }
            if (lb) {
                lb.classList.toggle('valid-lbl', ok);
            }
        });

        const sigBlock = document.getElementById('ownerSigBlock');
        const ph = document.getElementById('phOwnerSig');
        const lblSig = document.getElementById('lblOwnerSig');
        const wasDisabled = sigBlock.classList.contains('sig-disabled');

        if (allTextPopulated) {
            sigBlock.classList.remove('sig-disabled');
            if (!sigState.owner.hasInk) {
                ph.innerText = "Sign Here (Property Owner / Rep)";
            }
            if (wasDisabled) {
                setTimeout(() => resizeSigCanvas('owner'), 20);
            }
        } else {
            sigBlock.classList.add('sig-disabled');
            if (!sigState.owner.hasInk) {
                ph.innerText = "Complete mandatory fields above to unlock signature";
            }
        }

        if (lblSig) {
            lblSig.classList.toggle('valid-lbl', sigState.owner.locked);
        }

        const btnSubmit = document.getElementById('btnSubmitTowCon');
        btnSubmit.disabled = !(allTextPopulated && sigState.owner.locked);
    }

    function setupSigPad(key, canvasId) {
        const canvas = document.getElementById(canvasId);
        if (!canvas || sigState[key].canvas) return;
        const ctx = canvas.getContext('2d');
        sigState[key].canvas = canvas;
        sigState[key].ctx = ctx;

        const getPos = (e) => {
            const rect = canvas.getBoundingClientRect();
            const touch = e.touches ? e.touches[0] : e;
            return { x: (touch.clientX - rect.left), y: (touch.clientY - rect.top) };
        };

        const startDraw = (e) => {
            if (sigState[key].locked) return;
            e.preventDefault();
            sigState[key].drawing = true;
            sigState[key].hasInk = true;
            document.getElementById('phOwnerSig').style.display = 'none';
            const pos = getPos(e);
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
        };

        const moveDraw = (e) => {
            if (!sigState[key].drawing || sigState[key].locked) return;
            e.preventDefault();
            const pos = getPos(e);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        };

        const endDraw = () => {
            if (!sigState[key].drawing) return;
            sigState[key].drawing = false;
            ctx.closePath();
        };

        canvas.addEventListener('mousedown', startDraw);
        canvas.addEventListener('mousemove', moveDraw);
        window.addEventListener('mouseup', endDraw);
        canvas.addEventListener('touchstart', startDraw, { passive: false });
        canvas.addEventListener('touchmove', moveDraw, { passive: false });
        canvas.addEventListener('touchend', endDraw);
    }

    function resizeSigCanvas(key) {
        const st = sigState[key];
        if (!st.canvas || st.locked || st.hasInk) return;
        const rect = st.canvas.parentElement.getBoundingClientRect();
        if (rect.width === 0) return;
        const ratio = Math.max(window.devicePixelRatio || 1, 1);
        st.canvas.width = rect.width * ratio;
        st.canvas.height = rect.height * ratio;
        st.ctx.scale(ratio, ratio);
        st.ctx.lineCap = 'round';
        st.ctx.lineJoin = 'round';
        st.ctx.strokeStyle = '#000000';
        st.ctx.lineWidth = 2.6;
    }

    function clearSigPad(key) {
        const st = sigState[key];
        st.locked = false;
        st.hasInk = false;
        const wrap = document.getElementById('wrapOwnerSig');
        const btn = document.getElementById('btnConfirmOwnerSig');
        const ph = document.getElementById('phOwnerSig');

        wrap.classList.remove('locked');
        btn.classList.remove('confirmed');
        btn.innerText = "CONFIRM SIGNATURE ✔";
        ph.style.display = 'flex';

        resizeSigCanvas(key);
        if (st.ctx && st.canvas) {
            st.ctx.clearRect(0, 0, st.canvas.width, st.canvas.height);
        }
        validateTowConsent();
    }

    function confirmSigPad(key) {
        const st = sigState[key];
        if (!st.hasInk) {
            alert("Please sign inside the box before confirming.");
            return;
        }
        st.locked = true;
        const wrap = document.getElementById('wrapOwnerSig');
        const btn = document.getElementById('btnConfirmOwnerSig');
        wrap.classList.add('locked');
        btn.classList.add('confirmed');
        btn.innerText = "SIGNATURE CONFIRMED ✔";
        validateTowConsent();
    }

    async function submitTowConsentForm() {
        const propName = document.getElementById('tcComplexName').value.trim();
        const propAddress = document.getElementById('tcPropAddress').value.trim();
        const ownerRepName = document.getElementById('tcOwnerRepName').value.trim();
        const ownerPhone = document.getElementById('tcOwnerPhone').value.trim();

        if (!propName || !propAddress || !ownerRepName || !ownerPhone) {
            alert("Please complete all highlighted mandatory fields.");
            return;
        }
        if (!sigState.owner.locked) {
            alert("Please sign and tap CONFIRM SIGNATURE before submitting.");
            return;
        }

        const btn = document.getElementById('btnSubmitTowCon');
        btn.disabled = true;
        btn.innerText = "GENERATING PDF & SAVING PROPERTY...";

        const signedDate = getTodayAU();

        const payload = {
            action: "submit_tow_consent",
            effectiveDate: document.getElementById('tcEffectiveDate').value || getTodayISO(),
            expiryDate: document.getElementById('tcExpiryDate').value || "",
            accredNumber: "900 522 056",
            accredHolder: "National Carparking and Towing Solutions",
            propertyName: propName,
            ownerEntity: propName,
            complexName: propName,
            propAddress: propAddress,
            operatorName: "Brian Marhaba, Director",
            operatorDate: signedDate,
            ownerRepName: ownerRepName,
            ownerDate: signedDate,
            ownerPhone: ownerPhone,
            ownerSig: sigState.owner.canvas.toDataURL("image/png")
        };

        try {
            const res = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            if (result.status === "SUCCESS") {
                // Immediately refresh property list & counts so PROP tab and TOW dropdown reflect the new property
                loadPropertiesData(true);
                loadPropertiesDropdown();

                alert("Tow Consent Complete!\n• Filed in Drive (Current Tow Consents)\n• Added to Properties Log (Available in TOW App)\n• Emailed to info@nationaltowing.com.au\n• SMS sent to " + ownerPhone);
                if (result.pdfUrl) {
                    window.open(result.pdfUrl, '_blank');
                }
                initTowConsentDefaults();
            } else {
                alert("Error: " + (result.message || "Failed to generate Tow Consent PDF."));
                validateTowConsent();
            }
        } catch (err) {
            alert("Network error submitting Tow Consent form.");
            validateTowConsent();
        } finally {
            btn.innerText = "GENERATE PDF, SMS & EMAIL ✔";
        }
    }

    /* ==================== PASSES CONTROLLER ==================== */
    async function loadPasses() {
        const list = document.getElementById('passList');
        try {
            const res = await fetch(GOOGLE_SCRIPT_URL + "?action=get_passes&_t=" + Date.now());
            passesCache = await res.json();
            document.getElementById('lblPassCount').innerText = passesCache.length;
            renderPassList(passesCache);
        } catch(e) {
            list.innerHTML = `<div class="loading-box" style="color:#ff1744;">Error loading passes.</div>`;
        }
    }

    function renderPassList(items) {
        const list = document.getElementById('passList');
        if (!items || items.length === 0) {
            list.innerHTML = `<div class="loading-box">NO ACTIVE PASSES</div>`;
            return;
        }

        if (activePropFilter) {
            const filtered = items.filter(p => (p.property || 'GENERAL').toUpperCase() === activePropFilter);
            let html = `<button class="btn-back" onclick="clearPassFilter()">◀ BACK TO PROPERTIES</button>`;
            html += `<div style="font-size:15px; font-weight:900; color:#ab47bc; margin:4px 0 10px 0; text-transform:uppercase;">${activePropFilter} (${filtered.length})</div>`;
            html += filtered.map(p => {
                const parts = (p.expiry || "").split(/[-\s]/);
                const shortExp = parts.length >= 3 ? `${parts[0]} ${parts[1]} ${parts[2]}` : (p.expiry || "N/A");
                return `
                <div class="pass-detail-card" onclick="openEditPassModal(${p.rowIdx})">
                    <div class="pd-row-top">
                        <span class="pd-rego">${p.rego}</span>
                        <span class="pd-exp">EXP: ${shortExp}</span>
                    </div>
                    <div class="pd-origin">ISSUED: ${p.notes || 'MANAGER PORTAL'}</div>
                </div>
            `}).join('');
            list.innerHTML = html;
        } else {
            const grouped = {};
            items.forEach(p => {
                const prop = (p.property || 'GENERAL').toUpperCase();
                grouped[prop] = (grouped[prop] || 0) + 1;
            });
            const sortedProps = Object.keys(grouped).sort();
            list.innerHTML = sortedProps.map(prop => `
                <div class="pass-group-tile" onclick="setPassFilter('${prop.replace(/'/g, "\\'")}')">
                    <span class="pass-group-name">${prop}</span>
                    <span class="pass-group-count">${grouped[prop]}</span>
                </div>
            `).join('');
        }
    }

    function setPassFilter(propName) {
        activePropFilter = propName;
        filterPassList();
    }

    function clearPassFilter() {
        activePropFilter = null;
        document.getElementById('passSearch').value = "";
        filterPassList();
    }

    function filterPassList() {
        const q = document.getElementById('passSearch').value.trim().toUpperCase();
        let filtered = passesCache;
        if (q) {
            filtered = passesCache.filter(p => 
                (p.rego && p.rego.includes(q)) || (p.property && p.property.toUpperCase().includes(q))
            );
            activePropFilter = "SEARCH RESULTS"; 
        } else if (activePropFilter === "SEARCH RESULTS") {
            activePropFilter = null;
        }
        renderPassList(filtered);
    }

    async function loadPropertiesDropdown() {
        try {
            const res = await fetch(GOOGLE_SCRIPT_URL + "?action=get_properties&_t=" + Date.now());
            const data = await res.json();
            const select = document.getElementById('pProperty');
            select.innerHTML = "<option value=''>-- SELECT PROPERTY --</option>";
            data.forEach(p => {
                const name = typeof p === 'object' ? p.name : p;
                if (name) {
                    const opt = document.createElement('option');
                    opt.value = name;
                    opt.innerText = name;
                    select.appendChild(opt);
                }
            });
        } catch(e) {}
    }

    function openIssuePassModal() {
        document.getElementById('passModalTitle').innerText = "ISSUE VISITOR PASS";
        document.getElementById('pRowIdx').value = "";
        document.getElementById('pRego').value = "";
        document.getElementById('pNotes').value = "";
        document.getElementById('pDuration').value = "1";
        document.getElementById('passModal').style.display = 'flex';
    }

    function openEditPassModal(rowIdx) {
        const pass = passesCache.find(p => p.rowIdx === rowIdx);
        if (!pass) return;
        document.getElementById('passModalTitle').innerText = "EDIT PASS: " + pass.rego;
        document.getElementById('pRowIdx').value = pass.rowIdx;
        document.getElementById('pProperty').value = pass.property;
        document.getElementById('pRego').value = pass.rego;
        document.getElementById('pNotes').value = pass.notes || "";
        const days = parseInt(pass.duration, 10);
        document.getElementById('pDuration').value = !isNaN(days) ? String(days) : "1";
        document.getElementById('passModal').style.display = 'flex';
    }

    async function submitPassForm(e) {
        e.preventDefault();
        const btn = document.getElementById('btnSavePass');
        btn.innerText = "SAVING...";
        btn.disabled = true;

        const rowIdx = document.getElementById('pRowIdx').value;
        const payload = {
            action: rowIdx ? "update_pass" : "add_pass",
            rowIdx: rowIdx,
            property: document.getElementById('pProperty').value,
            rego: document.getElementById('pRego').value.trim().toUpperCase(),
            newRego: document.getElementById('pRego').value.trim().toUpperCase(),
            duration: document.getElementById('pDuration').value,
            notes: document.getElementById('pNotes').value.trim()
        };

        try {
            const res = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            if (result.status === "SUCCESS") {
                closeModal('passModal');
                loadPasses();
            } else {
                alert("Error: " + (result.message || "Failed to save pass"));
            }
        } catch(err) {
            alert("Network connection error.");
        } finally {
            btn.innerText = "CONFIRM PASS ✔";
            btn.disabled = false;
        }
    }

    /* ==================== PROPERTIES CONTROLLER ==================== */
    async function loadPropertiesData(silentBackground = false) {
        const list = document.getElementById('propList');
        try {
            const res = await fetch(GOOGLE_SCRIPT_URL + "?action=get_all_properties_data&_t=" + Date.now());
            const data = await res.json();
            if (data && data.status === "SUCCESS") {
                propHeaders = Array.isArray(data.headers) ? data.headers : [];
                propertiesCache = Array.isArray(data.rows) ? data.rows : [];
                localStorage.setItem('cached_properties_rows', JSON.stringify(propertiesCache));
                document.getElementById('lblPropCount').innerText = propertiesCache.length;
                if (!silentBackground || activeTab === 'props') {
                    renderPropList(propertiesCache);
                }
            } else if (!silentBackground) {
                list.innerHTML = `<div class="loading-box" style="color:#ff1744;">Error loading properties.</div>`;
            }
        } catch(e) {
            if (!silentBackground) {
                list.innerHTML = `<div class="loading-box" style="color:#ff1744;">Error loading properties: ${e.message}</div>`;
            }
        }
    }

    function formatDateString(str) {
        if (!str) return "";
        const s = String(str);
        if (s.includes("T") && s.includes("Z")) {
            const d = new Date(s);
            if (!isNaN(d.getTime())) {
                const dd = String(d.getDate()).padStart(2, '0');
                const mm = String(d.getMonth() + 1).padStart(2, '0');
                const yyyy = d.getFullYear();
                return `${dd}/${mm}/${yyyy}`;
            }
        }
        return str;
    }

    function parseAustralianDate(str) {
        if (!str) return null;
        if (str instanceof Date) return str;
        const s = String(str).trim();
        if (s.toUpperCase() === "OPEN ENDED") return "OPEN ENDED";
        
        const dmy = s.match(/^(\d{1,2})[\/\.-](\d{1,2})[\/\.-](\d{2,4})/);
        if (dmy) {
            let yr = parseInt(dmy[3], 10);
            if (yr < 100) yr += 2000;
            return new Date(yr, parseInt(dmy[2], 10) - 1, parseInt(dmy[1], 10));
        }

        const monMap = { JAN:0, FEB:1, MAR:2, APR:3, MAY:4, JUN:5, JUL:6, AUG:7, SEP:8, OCT:9, NOV:10, DEC:11 };
        const dMonY = s.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{2,4})/);
        if (dMonY) {
            let yr = parseInt(dMonY[3], 10);
            if (yr < 100) yr += 2000;
            const m = monMap[dMonY[2].toUpperCase()];
            if (m !== undefined) return new Date(yr, m, parseInt(dMonY[1], 10));
        }

        const fallback = new Date(s);
        return isNaN(fallback.getTime()) ? null : fallback;
    }

    function renderPropList(items) {
        const list = document.getElementById('propList');
        if (!items || !Array.isArray(items) || items.length === 0) {
            list.innerHTML = `<div class="loading-box">NO PROPERTIES RECORDED</div>`;
            return;
        }

        const getIdx = (name, fallback) => {
            if (!Array.isArray(propHeaders)) return fallback;
            const idx = propHeaders.findIndex(h => h && String(h).toUpperCase().includes(name.toUpperCase()));
            return idx !== -1 ? idx : fallback;
        };

        const authNameIdx  = getIdx("Auth Person Name", 4);
        const authPhoneIdx = getIdx("Auth Person Phone", 6);
        const authEmailIdx = getIdx("Auth Person Email", 7);
        const saDateIdx    = getIdx("SA Date", 13);
        
        let tcLinkIdx = getIdx("TC LINK", -1);
        if (tcLinkIdx === -1) tcLinkIdx = getIdx("TC ON FILE", 15);
        const tcExpIdx = getIdx("TC EXPIRY", 17);

        const now = new Date();
        const oneMonthFromNow = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000));

        list.innerHTML = items.map((r, idx) => {
            const vals = r.values || [];
            const name = String(vals[0] || "Unnamed").trim();
            const addr = String(vals[1] || "").trim();
            const suburb = String(vals[2] || "").trim();

            let displayLoc = addr;
            if (suburb) {
                displayLoc = displayLoc ? `${displayLoc}, ${suburb}` : suburb;
            }
            if (!displayLoc) displayLoc = "No Address Provided";
            
            const authName  = String(vals[authNameIdx] || "").trim();
            const authPhone = String(vals[authPhoneIdx] || "").trim();
            const authEmail = String(vals[authEmailIdx] || "").trim();
            const saDateRaw = String(vals[saDateIdx] || "").trim();
            const tcLinkVal = String(vals[tcLinkIdx] || "").trim();
            const tcExpRaw  = String(vals[tcExpIdx] || "").trim();

            const parsedExpiry = parseAustralianDate(tcExpRaw);

            let isRed = false;
            if (!tcExpRaw || !saDateRaw) {
                isRed = true;
            } else if (parsedExpiry !== "OPEN ENDED") {
                if (!parsedExpiry || parsedExpiry < oneMonthFromNow) {
                    isRed = true;
                }
            }

            let statusClass = "tile-green";
            if (isRed) {
                statusClass = "tile-red";
            } else {
                const tcUp = tcLinkVal.toUpperCase();
                const hasValidConsent = tcLinkVal.includes("http://") || tcLinkVal.includes("https://") || tcLinkVal.includes("drive.google") || tcUp === "YES";
                if (!authName || !authPhone || !authEmail || !hasValidConsent || tcUp === "NO") {
                    statusClass = "tile-orange";
                }
            }

            return `
                <div class="prop-tile ${statusClass}" onclick="openPropertyDetail(${idx})">
                    <div class="prop-tile-name">${name}</div>
                    <div class="prop-tile-addr">${displayLoc}</div>
                </div>
            `;
        }).join('');
    }

    function filterPropList() {
        const q = document.getElementById('propSearch').value.trim().toUpperCase();
        if (!q) { renderPropList(propertiesCache); return; }
        const filtered = propertiesCache.filter(r => 
            String(r.values[0] || '').toUpperCase().includes(q) || 
            String(r.values[1] || '').toUpperCase().includes(q) ||
            String(r.values[2] || '').toUpperCase().includes(q)
        );
        renderPropList(filtered);
    }

    function openPropertyDetail(idx) {
        const fieldsContainer = document.getElementById('propFormFields');
        let vals = [];

        if (idx === -1) {
            currentPropRowIdx = -1;
            document.getElementById('propModalTitle').innerText = "ADD NEW PROPERTY";
            vals = new Array(propHeaders.length || 20).fill("");
        } else {
            const rowData = propertiesCache[idx];
            currentPropRowIdx = rowData.rowIdx;
            document.getElementById('propModalTitle').innerText = String(rowData.values[0] || "EDIT PROPERTY");
            vals = rowData.values;
        }

        fieldsContainer.innerHTML = propHeaders.map((header, colIdx) => {
            let val = String(vals[colIdx] || "");
            const cleanHeader = String(header || "").trim().toUpperCase();
            
            let extraHtml = "";
            if ((cleanHeader.includes("TC LINK") || cleanHeader.includes("TC ON FILE")) && (val.includes("http://") || val.includes("https://") || val.includes("drive.google"))) {
                extraHtml = `<a href="${val}" target="_blank" rel="noopener noreferrer" class="btn-view-consent">📂 VIEW TOW CONSENT</a>`;
            }

            val = formatDateString(val).replace(/"/g, '&quot;');
            return `
                <div class="f-field">
                    <label class="f-label">${header || `Column ${colIdx + 1}`}</label>
                    ${extraHtml}
                    <input type="text" class="f-input" id="col_${colIdx}" value="${val}">
                </div>
            `;
        }).join('');

        document.getElementById('propModal').style.display = 'flex';
    }

    async function submitPropertyForm() {
        const btn = document.getElementById('btnSaveProp');
        btn.innerText = "SAVING...";
        btn.disabled = true;

        const newValues = [];
        for (let i = 0; i < propHeaders.length; i++) {
            const el = document.getElementById('col_' + i);
            newValues.push(el ? el.value.trim() : "");
        }

        const payload = {
            action: currentPropRowIdx === -1 ? "add_new_property" : "update_property_data",
            rowIdx: currentPropRowIdx,
            values: newValues
        };

        try {
            const res = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
            const result = await res.json();
            if (result.status === "SUCCESS") {
                closeModal('propModal');
                loadPropertiesData(false);
                loadPropertiesDropdown();
            } else {
                alert("Error: " + (result.message || "Failed to save"));
            }
        } catch(err) {
            alert("Network connection error.");
        } finally {
            btn.innerText = "SAVE PROPERTY ✔";
            btn.disabled = false;
        }
    }

    /* ==================== RELEASE ARCHIVE CONTROLLER ==================== */
    async function loadReleaseArchive() {
        const list = document.getElementById('archList');
        const cached = localStorage.getItem('cached_release_archive');
        if (cached && archiveCache.length === 0) {
            try {
                archiveCache = JSON.parse(cached);
                document.getElementById('lblArchCount').innerText = archiveCache.length;
                filterArchiveList();
            } catch(e) {}
        }
        try {
            const res = await fetch(GOOGLE_SCRIPT_URL + "?action=get_release_archive&_t=" + Date.now());
            const data = await res.json();
            if (Array.isArray(data)) {
                archiveCache = data;
                localStorage.setItem('cached_release_archive', JSON.stringify(data));
                document.getElementById('lblArchCount').innerText = archiveCache.length;
                filterArchiveList();
            }
        } catch(e) {
            if (archiveCache.length === 0) {
                list.innerHTML = `<div class="loading-box" style="color:#ff1744;">Error loading release archive.</div>`;
            }
        }
    }

    function filterArchiveList() {
        const q = (document.getElementById('archSearch').value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (!q) {
            renderArchiveList(archiveCache);
            return;
        }
        const filtered = archiveCache.filter(item => {
            const r = String(item.rego || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
            return r.includes(q);
        });
        renderArchiveList(filtered);
    }

    function renderArchiveList(items) {
        const list = document.getElementById('archList');
        if (!items || items.length === 0) {
            list.innerHTML = `<div class="loading-box">NO ARCHIVED VEHICLES FOUND</div>`;
            return;
        }

        list.innerHTML = items.map(item => {
            const mm = [item.make, item.model].filter(Boolean).join(' ');
            const desc = mm ? (item.colour ? `${mm} (${item.colour})` : mm) : (item.colour || '');
            const subLine = [desc, item.releasedTime ? `REL: ${item.releasedTime}` : ''].filter(Boolean).join(' • ');

            if (item.folderUrl) {
                return `
                    <a href="${item.folderUrl}" target="_blank" rel="noopener noreferrer" class="arch-card">
                        <div class="arch-info">
                            <div class="arch-top">
                                <span class="arch-rego">${item.rego}</span>
                                <span class="arch-prop">${item.property || 'GENERAL'}</span>
                            </div>
                            ${subLine ? `<div class="arch-meta">${subLine}</div>` : ''}
                        </div>
                        <span class="arch-folder-pill">📁 FOLDER ➔</span>
                    </a>
                `;
            } else {
                return `
                    <div class="arch-card" style="opacity:0.6; cursor:default;">
                        <div class="arch-info">
                            <div class="arch-top">
                                <span class="arch-rego">${item.rego}</span>
                                <span class="arch-prop">${item.property || 'GENERAL'}</span>
                            </div>
                            ${subLine ? `<div class="arch-meta">${subLine}</div>` : ''}
                        </div>
                        <span class="arch-folder-pill no-folder">NO FOLDER</span>
                    </div>
                `;
            }
        }).join('');
    }
</script>
</body>
</html>
