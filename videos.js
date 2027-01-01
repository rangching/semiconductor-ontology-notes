// ============================================================
//  影片連結
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLH4b-pR-W7E4"; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "D3l3GiwCYUM", mp4: "", duration: "14:14", sections: [0, 108, 195, 294, 408, 514, 627, 700], noVoice: "", short: "" },
  u02: { youtube: "bjG1HWhMl7Q", mp4: "", duration: "14:07", sections: [0, 104, 187, 284, 385, 508, 623, 724], noVoice: "", short: "" },
  u03: { youtube: "6qNUk74ZmKc", mp4: "", duration: "14:21", sections: [0, 98, 190, 297, 397, 509, 629, 712], noVoice: "", short: "" },
  u04: { youtube: "MNLuUFAQpmg", mp4: "", duration: "14:27", sections: [0, 108, 231, 339, 449, 577, 665, 764], noVoice: "", short: "" },
  u05: { youtube: "nO8jvnfjokE", mp4: "", duration: "14:03", sections: [0, 90, 171, 263, 379, 473, 581, 738], noVoice: "", short: "" },
  u06: { youtube: "Pl3mZvkBLP8", mp4: "", duration: "14:15", sections: [0, 108, 195, 289, 383, 526, 635, 741], noVoice: "", short: "" },
  u07: { youtube: "FdKhi2ocEKc", mp4: "", duration: "14:18", sections: [0, 120, 215, 314, 404, 522, 633, 736], noVoice: "", short: "" },
  u08: { youtube: "4rch1ViqT6Q", mp4: "", duration: "14:07", sections: [0, 98, 167, 282, 403, 502, 625, 729], noVoice: "", short: "" },
  u09: { youtube: "dU2IKw3SRIs", mp4: "", duration: "14:20", sections: [0, 91, 172, 287, 401, 532, 646, 745], noVoice: "", short: "" },
  u10: { youtube: "OV471lCtHIs", mp4: "", duration: "14:14", sections: [0, 89, 210, 322, 403, 520, 650, 743], noVoice: "", short: "" },
  u11: { youtube: "dHnKjlBOcVo", mp4: "", duration: "14:09", sections: [0, 85, 172, 267, 349, 465, 601, 701], noVoice: "", short: "" },
  u12: { youtube: "MY1dZoaWzqE", mp4: "", duration: "14:19", sections: [0, 111, 205, 301, 385, 523, 664, 774], noVoice: "", short: "" },
  u13: { youtube: "xdHEgTd-qy0", mp4: "", duration: "14:13", sections: [0, 80, 193, 296, 423, 522, 642, 749], noVoice: "", short: "" },
  u14: { youtube: "QKLA_hOWetE", mp4: "", duration: "14:05", sections: [0, 112, 205, 326, 423, 547, 635, 754], noVoice: "", short: "" },
  u15: { youtube: "XvT-FP_6l8s", mp4: "", duration: "14:05", sections: [0, 124, 212, 310, 392, 534, 685, 770], noVoice: "", short: "" }
};
