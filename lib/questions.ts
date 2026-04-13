export type Answer = string | string[];

export interface Question {
  id: string;
  text: string;
  type: 'single' | 'multi' | 'text';
  options?: string[];
  placeholder?: string;
  section: string;
  sectionIcon: string;
  skipIf?: (answers: Record<string, Answer>) => boolean;
  aiResponse?: string; // Friendly response after answering
}

export const questions: Question[] = [
  // Section 1: 基礎環境
  {
    id: 'q1',
    text: '首先，請問貴公司的名稱和主要行業是什麼呢？',
    type: 'text',
    placeholder: '例：台灣建材股份有限公司 / 製造業',
    section: '基礎環境',
    sectionIcon: '🏢',
    aiResponse: '很高興認識您！讓我們繼續了解您的需求。'
  },
  {
    id: 'q2',
    text: '預計會有多少人使用這套系統？',
    type: 'single',
    options: ['1-10 人', '11-50 人', '51-200 人', '200 人以上'],
    section: '基礎環境',
    sectionIcon: '🏢',
    aiResponse: '了解！這會影響系統的授權規劃。'
  },
  {
    id: 'q3',
    text: '有分公司或多個據點需要管理嗎？',
    type: 'single',
    options: ['否，單一據點', '是，2-5 個據點', '是，6 個以上據點'],
    section: '基礎環境',
    sectionIcon: '🏢',
    aiResponse: '好的，這會影響多據點庫存調撥的設計。'
  },
  {
    id: 'q4',
    text: '目前主要用什麼工具管理業務？（可複選）',
    type: 'multi',
    options: ['Excel', '舊型 ERP', '紙本記錄', 'LINE 群組', 'POS 系統', '無系統'],
    section: '基礎環境',
    sectionIcon: '🏢',
    aiResponse: '明白了！我們會考慮資料轉移的需求。'
  },
  {
    id: 'q5',
    text: '業務流程中最常出現什麼人為錯誤？',
    type: 'text',
    placeholder: '例：訂單數量抄錯、出貨地址搞混...',
    section: '基礎環境',
    sectionIcon: '🏢',
    aiResponse: '這些痛點我們會特別注意，透過系統來避免！'
  },
  {
    id: 'q6',
    text: '需要處理外幣交易嗎？',
    type: 'single',
    options: ['否，只用台幣', '是，偶爾有外幣需求', '是，日常大量外幣交易'],
    section: '基礎環境',
    sectionIcon: '🏢',
    aiResponse: '收到！這會影響多幣別功能的配置。'
  },

  // Section 2: 進銷存
  {
    id: 'q7',
    text: '您的主要銷售模式是？（可複選）',
    type: 'multi',
    options: ['批發', '零售', '電商', 'B2B 專案制', '混合模式'],
    section: '進銷存',
    sectionIcon: '📦',
    aiResponse: '很好！這會決定訂單流程的複雜度。'
  },
  {
    id: 'q8',
    text: '訂單成交後需要主管審核嗎？',
    type: 'single',
    options: ['不需要，直接生效', '需要一層主管審核', '需要多層簽核流程'],
    section: '進銷存',
    sectionIcon: '📦',
    aiResponse: '了解！我們會設計對應的審核機制。'
  },
  {
    id: 'q9',
    text: '需要「報價單轉正式訂單」的功能嗎？',
    type: 'single',
    options: ['需要', '不需要，直接開單', '不確定'],
    section: '進銷存',
    sectionIcon: '📦',
    aiResponse: '好的，這在 B2B 業務中很常見。'
  },
  {
    id: 'q10',
    text: '產品有規格組合嗎？（如尺寸、顏色）',
    type: 'single',
    options: ['無，產品皆為單一規格', '有，如尺寸/顏色', '有，多層複雜屬性'],
    section: '進銷存',
    sectionIcon: '📦',
    aiResponse: '明白！這會影響產品主檔的設計。'
  },
  {
    id: 'q11',
    text: '需要系統自動計算業務獎金嗎？',
    type: 'single',
    options: ['需要', '不需要', '未來可能需要'],
    section: '進銷存',
    sectionIcon: '📦',
    aiResponse: '收到！這能大幅提升業務團隊的積極性。'
  },
  {
    id: 'q12',
    text: '產品單價是固定的嗎？',
    type: 'single',
    options: ['固定單價', '依客戶等級有不同價單', '兩者都有'],
    section: '進銷存',
    sectionIcon: '📦',
    aiResponse: '了解！我們會設計彈性的價格管理。'
  },

  // Section 3: 倉庫管理
  {
    id: 'q13',
    text: '有多少個倉庫需要管理？',
    type: 'single',
    options: ['1 個', '2-3 個', '4 個以上', '寄倉於第三方'],
    section: '倉庫管理',
    sectionIcon: '🏭',
    aiResponse: '好的！這會影響庫存調撥的設計。'
  },
  {
    id: 'q14',
    text: '需要精細到「儲位/貨架」管理嗎？',
    type: 'single',
    options: ['需要', '不需要，倉庫層級即可'],
    section: '倉庫管理',
    sectionIcon: '🏭',
    aiResponse: '明白！儲位管理能大幅提升撿貨效率。'
  },
  {
    id: 'q15',
    text: '產品有批號或效期管理需求嗎？',
    type: 'single',
    options: ['需要批號管理', '需要效期管理', '兩者都需要', '不需要'],
    section: '倉庫管理',
    sectionIcon: '🏭',
    aiResponse: '收到！這對食品、藥品業特別重要。'
  },
  {
    id: 'q16',
    text: '多久盤點一次庫存？',
    type: 'single',
    options: ['每月定期', '每季定期', '年度盤點', '隨機盤點', '目前未盤點'],
    section: '倉庫管理',
    sectionIcon: '🏭',
    aiResponse: '了解！我們會設計對應的盤點流程。'
  },
  {
    id: 'q17',
    text: '出貨時需要記錄物流單號並追蹤嗎？',
    type: 'single',
    options: ['需要', '不需要', '偶爾需要'],
    section: '倉庫管理',
    sectionIcon: '🏭',
    aiResponse: '好的！這能提升客戶滿意度。'
  },

  // Section 4: 生產管理（條件顯示）
  {
    id: 'q18',
    text: '產品涉及加工或組裝流程嗎？',
    type: 'single',
    options: ['有加工/組裝', '純買賣，不加工'],
    section: '生產管理',
    sectionIcon: '⚙️',
    aiResponse: '明白！這會決定是否需要生產模組。'
  },
  {
    id: 'q19',
    text: '需要管理 BOM 表（產品組成零件清單）嗎？',
    type: 'single',
    options: ['需要', '不需要', '不確定'],
    section: '生產管理',
    sectionIcon: '⚙️',
    skipIf: (answers) => answers.q18 === '純買賣，不加工',
    aiResponse: 'BOM 表是生產管理的核心！'
  },
  {
    id: 'q20',
    text: '需要追蹤半成品的庫存嗎？',
    type: 'single',
    options: ['需要', '不需要'],
    section: '生產管理',
    sectionIcon: '⚙️',
    skipIf: (answers) => answers.q18 === '純買賣，不加工',
    aiResponse: '好的！這能更精確掌握生產進度。'
  },
  {
    id: 'q21',
    text: '有外發加工的管理需求嗎？',
    type: 'single',
    options: ['需要', '不需要'],
    section: '生產管理',
    sectionIcon: '⚙️',
    skipIf: (answers) => answers.q18 === '純買賣，不加工',
    aiResponse: '了解！我們會設計外包商管理功能。'
  },

  // Section 5: 財務與權限
  {
    id: 'q22',
    text: '財務報表需要到什麼程度？',
    type: 'single',
    options: ['僅需進銷存對帳', '需要損益表', '需要資產負債表', '完整財務三表'],
    section: '財務與權限',
    sectionIcon: '💼',
    aiResponse: '收到！這會影響會計模組的深度。'
  },
  {
    id: 'q23',
    text: '權限管理需要多細？',
    type: 'single',
    options: ['依部門區分', '依職級細分讀取/編輯/刪除', '最高階細分＋稽核紀錄'],
    section: '財務與權限',
    sectionIcon: '💼',
    aiResponse: '明白！嚴謹的權限能避免資料外洩。'
  },
  {
    id: 'q24',
    text: '需要「表單修改日誌」嗎？（誰在何時改了什麼）',
    type: 'single',
    options: ['需要', '不需要'],
    section: '財務與權限',
    sectionIcon: '💼',
    aiResponse: '這對稽核和追蹤很重要！'
  },
  {
    id: 'q25',
    text: '最看重哪些分析指標？（可複選）',
    type: 'multi',
    options: ['毛利分析', '庫存周轉率', '客戶貢獻度', '業務業績排名', '逾期應收帳款', '採購成本分析'],
    section: '財務與權限',
    sectionIcon: '💼',
    aiResponse: '很好！我們會設計對應的報表儀表板。'
  },
  {
    id: 'q26',
    text: '主要用什麼裝置操作系統？',
    type: 'single',
    options: ['100% 電腦', '50% 手機 + 50% 電腦', '需要平板巡庫存', '多設備混用'],
    section: '財務與權限',
    sectionIcon: '💼',
    aiResponse: '了解！我們會優化對應裝置的體驗。'
  },
  {
    id: 'q27',
    text: '最後一題！如果系統只能自動幫您做一件事，您希望是什麼？',
    type: 'text',
    placeholder: '例：自動催收逾期帳款、每天早上寄出庫存警示...',
    section: '核心需求',
    sectionIcon: '🎯',
    aiResponse: '太棒了！這就是您的核心痛點，我們會特別重視！'
  },
];
