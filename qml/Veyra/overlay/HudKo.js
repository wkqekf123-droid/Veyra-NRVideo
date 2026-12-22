// SPDX-License-Identifier: GPL-3.0-only
// Korean display text for the GameSub HUD (police radio panel, radio/podcast/NPC prefixes).
// Only what is drawn is translated. Data keys the HUD compares (unit, state, stage, kind,
// mode, role, ...) stay unchanged, so matching logic and the subtitle databases are untouched.
// Active when the Veyra interface language is Korean (Qt.uiLanguage === "ko").
.pragma library
.import "HudKoData.js" as D

var table = {
    // caption prefixes
    "电台：": "라디오: ", "播客：": "팟캐스트: ", "路人：": "행인: ",
    "电台:\u00a0": "라디오:\u00a0", "播客:\u00a0": "팟캐스트:\u00a0",
    // time
    "刚刚": "방금", "分钟前": "분 전", "秒前": "초 전",
    "999分钟前": "999분 전", "59秒前": "59초 전", "1分钟前": "1분 전",
    // report sources
    "警员目视": "경관 목격", "目击来电": "목격자 신고", "监控录像": "CCTV 영상", "追踪器": "추적기",
    "警员": "경관", "来电": "신고", "监控": "CCTV", "追踪": "추적",
    // visual / search state
    "报告目视": "목격 보고", "恢复目视": "재포착", "已恢复目视": "재포착", "失去目视": "시야 놓침",
    "失去目视继续搜索": "시야 놓침 · 수색 계속",
    "接到报案": "신고 접수", "疑似发现": "발견 추정", "各单位撤回": "전 단위 철수", "搜索通报": "수색 통보",
    "末次：": "마지막: ", "继续搜索": "수색 계속", "已下达搜索指令": "수색 지시 하달", "已下达撤回指令": "철수 지시 하달",
    "区域警戒 · 特征已知": "구역 경계 · 인상착의 파악", "区域警戒 · 特征未知": "구역 경계 · 인상착의 불명",
    "未激活": "비활성", "正在响应": "출동 중",
    // tracker
    "信号丢失（旧通报）": "신호 끊김 (이전 통보)", "信号恢复（旧通报）": "신호 복구 (이전 통보)",
    "追踪信号（旧通报）": "추적 신호 (이전 통보)", "追踪信号已丢失": "추적 신호 끊김",
    "追踪信号已恢复": "추적 신호 복구", "追踪信号正常": "추적 신호 정상",
    "追踪器信号中断": "추적기 신호 끊김", "收到追踪器通报": "추적기 통보 수신",
    // mobility
    "徒步": "도보", "未知车辆": "불명 차량", "摩托车": "오토바이", "自行车": "자전거", "航空器": "항공기",
    "船只": "선박", "降落伞": "낙하산", "游泳": "수영", "列车": "열차", "空中移动": "공중 이동",
    "载具": "차량", "移动": "이동",
    // appearance / suspects
    "上装": "상의", "下装": "하의", "全身": "전신", "头部": "머리",
    "嫌犯 A": "용의자 A", "嫌犯 B": "용의자 B", "嫌犯": "용의자", "嫌疑人": "용의자",
    "已知外貌": "인상착의 파악", "警方掌握的外观": "경찰이 파악한 인상착의", "身份已确认": "신원 확인됨",
    "⑂ 嫌犯分头行动": "⑂ 용의자 분산 도주", "◈ 多名嫌犯": "◈ 다수 용의자", "◈ 身份已确认": "◈ 신원 확인됨",
    "多名嫌犯已分开": "다수 용의자 분산", "可能携带武器": "무기 소지 가능성", "重武装嫌犯": "중무장 용의자",
    "武装嫌犯": "무장 용의자", "警员倒地": "경관 쓰러짐",
    "杰森·杜瓦尔": "제이슨 듀발", "露西娅·卡米诺斯": "루시아 카미노스",
    // location
    "警力部署点": "경찰 배치 지점", "已知位置": "파악된 위치",
    // units
    "支援": "지원", "路障": "바리케이드", "警力": "경찰 병력", "特警": "SWAT", "战术单位": "전술 유닛",
    "空中单位": "공중 유닛", "急救": "구급대", "消防": "소방대", "警犬单位": "K9 유닛", "增援": "증원",
    "国安局": "NOOSE", "海岸警卫队": "해안경비대", "坦克支援": "전차 지원", "绳降单位": "레펠 유닛",
    "水上单位": "수상 유닛", "军方增援": "군 증원",
    // support / deployment labels from the recognition runtime
    "路障待部署": "바리케이드 설치 대기", "路障已设置": "바리케이드 설치됨", "路障部署中": "바리케이드 설치 중",
    "路障部署指令": "바리케이드 설치 지시", "已请求航空搜索": "항공 수색 요청됨", "已请求急救": "구급대 요청됨",
    "空中支援请求": "항공 지원 요청", "已请求增援": "증원 요청됨", "已请求特警": "SWAT 요청됨",
    "已请求国安局支援": "NOOSE 지원 요청됨", "空中单位暂不可用": "공중 유닛 일시 사용 불가",
    "空中单位返航": "공중 유닛 복귀", "空中单位返回加油": "공중 유닛 급유 복귀", "空中单位加油中": "공중 유닛 급유 중",
    "空中单位前往加油": "공중 유닛 급유 이동", "空中单位燃油不足": "공중 유닛 연료 부족", "支援通报": " 지원 통보",
    "公路": "고속도로 ", "匝道": "램프 ", "路口": "교차로 ", "出口": "출구 ", "横向": "측면 ", "前方": "전방 ",
    // speakers
    "调度中心": "상황실", "中央调度": "중앙 상황실", "空中支援": "항공 지원", "警频": "경찰 무전",
    // misc
    "驾驶": "", "一辆": "", "一架": "", "一艘": "", "一台": "", "在一": "",
    "暂定": "잠정", "可能：": "가능성: ", "可能": "가능성 ", "疑似": "의심 "
}

// Runtime labels first, then the police metadata vocabulary (places, vehicles, clothing, crimes ...).
var merged = (function() {
    var m = {}
    for (var a in D.data) m[a] = D.data[a]
    for (var b in table) m[b] = table[b]
    return m
})()
// Longest first so that composed labels translate whole names before their parts.
// Single characters are only translated as an exact match.
var keys = Object.keys(merged).filter(function(k) { return k.length > 1 })
                              .sort(function(a, b) { return b.length - a.length })
var han = /[\u3400-\u9fff]/
var memo = {}

function active() {
    return String(Qt.uiLanguage || "").toLowerCase().indexOf("ko") === 0
}

function t(value) {
    var s = value === undefined || value === null ? "" : String(value)
    if (!s || !active() || !han.test(s)) return s
    if (merged[s] !== undefined) return merged[s]
    if (memo[s] !== undefined) return memo[s]
    var out = s
    for (var i = 0; i < keys.length && han.test(out); ++i) {
        var k = keys[i]
        if (out.indexOf(k) >= 0) out = out.split(k).join(merged[k])
    }
    out = out.replace(/\s{2,}/g, " ").trim()
    memo[s] = out
    return out
}

// Keys the HUD compares or uses as identities: never translated.
var keep = {unit: 1, state: 1, stage: 1, kind: 1, mode: 1, action: 1, direction: 1, role: 1,
            speakerRole: 1, subjectId: 1, id: 1, audioId: 1, identity: 1, presentationId: 1,
            certainty: 1, source: 1, channel: 1, vehicleClass: 1}

// Translate every displayed string inside a police status snapshot.
function status(value, key) {
    if (!active() || value === null || value === undefined) return value
    if (typeof value === "string") return keep[key] ? value : t(value)
    if (Array.isArray(value)) return value.map(function(v) { return status(v, key) })
    if (typeof value === "object") {
        var out = {}
        for (var k in value) out[k] = status(value[k], k)
        return out
    }
    return value
}

// Korean phrasing for support units (Korean puts the state after the unit).
function stageLabel(phase, unit, item) {
    var u = t(unit)
    if (unit === "路障") {
        if (phase === "pending") return t("路障待部署")
        if (phase === "on_scene") return t("路障已设置")
    }
    switch (phase) {
    case "outbound_order":
        return u + " " + (item.action === "stand_down" ? "철수" : "복귀")
            + (item.stage === "authorized" ? " 승인" : item.stage === "requested" ? " 요청" : " 지시")
    case "pending": return u + " 대기"
    case "incoming": return u + " 이동 중"
    case "on_scene": return u + " 도착"
    case "leaving": return u + " 철수 중"
    case "withdrawn": return u + " 철수 완료"
    case "unavailable": return u + " 사용 불가"
    case "deploying": return u + " 배치 중"
    case "reported": return ""
    default: return t(item.label || unit)
    }
}
