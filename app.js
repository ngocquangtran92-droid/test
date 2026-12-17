// --- Biểu tượng lá cờ Việt Nam (khi VIE) & quả địa cầu (khi ENG) ---
const VN_FLAG_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 20" class="flag-vn" aria-hidden="true"><rect width="30" height="20" fill="#da251d"/><polygon points="15,4 17.94,13.08 10.21,7.45 19.79,7.45 12.06,13.08" fill="#ff0"/></svg>';
const GLOBE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="globe-icon" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>';

function setLangBtnContent(btnEl, lang) {
  if (!btnEl) return;
  const isEn = lang === 'en';
  const iconHtml = isEn ? GLOBE_SVG : VN_FLAG_SVG;
  const codeText = isEn ? 'ENG' : 'VIE';
  btnEl.innerHTML = `${iconHtml}<span>${codeText}</span>`;
}

// --- Bộ từ điển đa ngôn ngữ VIE / ENG ---
const I18N = {
  vi: {
    appSubtitle: 'Tự kiểm tra phần cứng',
    pwaBannerHtml: '💡 Thêm <strong>Tui Check</strong> vào Màn hình chính: Trong Safari hoặc Chrome, bấm <strong>Chia sẻ → Thêm vào Màn hình chính → Thêm</strong>. Sau đó mở Tui Check từ icon trên Màn hình chính. Nếu icon cũ không mở như ứng dụng, hãy xóa icon đó rồi thêm lại.<br>📱 Android: Mở trang bằng Chrome → ⋮ → Cài đặt và tạo lối tắt → Cài đặt. Ứng dụng sẽ hiển thị trên Màn hình chính.',
    themeLight: '🎨 Sáng',
    themeBlue: '🎨 Xanh Pro',
    themeDark: '🎨 Tối',
    langCode: 'VIE',
    statusPending: 'Chưa test',
    statusPass: 'ĐẠT ✓',
    statusFail: 'LỖI ✕',
    cardScreenTitle: 'Màn hình & Điểm chết',
    cardScreenDesc: 'Đỏ, Xanh, Trắng, Đen OLED',
    cardTouchTitle: 'Cảm ứng',
    cardTouchDesc: 'Ô viền quanh & 2 đường chéo X',
    cardCameraTitle: 'Camera Trước / Sau',
    cardCameraDesc: 'Chọn từng mục camera riêng',
    cardMicTitle: 'Micro thu âm',
    cardMicDesc: 'Đo sóng âm & ghi 10s nghe lại',
    cardSpeakerTitle: 'Loa Trên & Loa Dưới',
    cardSpeakerDesc: 'Kiểm tra tín hiệu trái / phải',
    cardGyroTitle: 'Cảm biến xoay & Lắc',
    cardGyroDesc: 'Con quay hồi chuyển 3 trục',
    cardCpuTitle: 'Test CPU / GPU & Ép tải',
    cardCpuDesc: 'Đo CPU đa nhân, GPU 3D WebGL & ép tải 100% kiểm tra sập nguồn',
    cardNetTitle: 'Test Mạng Wi-Fi & 4G',
    cardNetDesc: 'Đo Ping, Jitter, tốc độ Tải xuống (Download) & Tải lên (Upload)',
    btnReload: 'Tải lại trang',
    confirmReload: 'Bạn có chắc muốn tải lại trang? Kết quả kiểm tra chưa lưu sẽ bị xóa.',
    btnExportReport: 'Xuất phiếu kiểm tra',
    authorSummary: 'Thông tin tác giả',
    authorLabel: 'Tác giả:',
    authorEmailLabel: 'Email liên hệ:',
    authorDonateLabel: 'Ủng hộ qua MoMo',
    authorDonateNote: 'Đóng góp của bạn sẽ giúp tác giả phát triển các phiên bản tiếp theo.',
    copyMomoBtn: 'Copy số',
    copiedMomoBtn: 'Đã copy ✓',
    btnClose: 'Đóng',
    btnPass: 'ĐẠT ✓',
    btnFail: 'LỖI ✕',
    panelScreenTitle: '1. Test Màn hình & Điểm chết',
    panelScreenNote: 'Màn hình sẽ chuyển sang chế độ phủ kín toàn bộ màu đơn sắc (Đỏ, Xanh lá, Xanh dương, Trắng, Đen, Xám). Chạm vào màn hình để đổi màu liên tiếp.',
    btnStartColor: 'Bắt đầu phủ màu toàn màn hình',
    colorLabels: [
      'Đỏ (1/6) - Soi điểm chết',
      'Xanh lá (2/6) - Soi điểm chết',
      'Xanh dương (3/6) - Soi điểm chết',
      'Trắng (4/6) - Soi ám vàng / hở sáng',
      'Đen (5/6) - Soi điểm sáng OLED',
      'Xám tối (6/6) - Soi ám màn / lưu ảnh'
    ],
    panelTouchTitle: '2. Cảm ứng',
    panelTouchNote1: 'Khung ô vuông bao quanh 4 viền và 2 đường chéo chữ X bằng các thanh chữ nhật xếp chồng liên tiếp, tự động dời xuống dưới tai thỏ / Dynamic Island.',
    panelTouchNote2: '<strong>Lưu ý:</strong> Bài test chỉ kiểm tra vùng nội dung màn hình. Thanh trạng thái, tai thỏ / Dynamic Island và thanh điều hướng có thể không nhận thao tác chạm từ trang.',
    touchSizeLabel: 'Kích thước ô (tùy chỉnh):',
    touchStdSuffix: ' (Tiêu chuẩn)',
    sizeSmall: 'Nhỏ (22px)',
    sizeStd: 'Chuẩn (30px)',
    sizeLarge: 'Lớn (40px)',
    btnTouchClassic: 'Classic',
    btnTouchModern: 'Hiện Đại',
    touchClear: 'Xóa',
    touchDone: 'Xong',
    touchFingers: 'ngón',
    panelCameraTitle: '3. Test Các Mục Camera',
    camLoading: 'Đang đọc danh sách camera...',
    camFsBtn: '🔍 Toàn màn hình',
    camFsClose: '✕ Thu nhỏ',
    camRecBtnIdle: '🔴 Quay test (không lưu)',
    camDefaultStatus: 'Nhấn Cam Trước hoặc chọn loại Cam Sau để mở camera.',
    camTestedTag: '✓ Đã mở',
    camKindBack: 'Cam Sau Chính',
    camKindUltra: 'Cam Siêu Rộng',
    camKindTele: 'Cam Tele',
    camKindFront: 'Cam Trước',
    camKindVirtual: 'Cam Ghép',
    camKindDesk: 'Desk View',
    camKindUnknown: 'Camera',
    panelMicTitle: '4. Test Micro Thu Âm',
    micLevelLabel: 'Mức tín hiệu thu vào:',
    micDefaultStatus: 'Đang mở micro... Hãy nói hoặc gõ nhẹ cạnh đáy máy, sau đó bấm Ghi âm 10 giây để nghe thử độ rè của mic.',
    micRecBtnIdle: '🎙️ Ghi âm 10 giây',
    micRecBtnAgain: '🎙️ Ghi lại 10 giây',
    micPlayBtnIdle: '▶️ Phát lại',
    micPlayBtnStop: '⏹️ Dừng phát',
    panelSpeakerTitle: '5. Kiểm Tra Kênh Âm Thanh',
    spkCleanTitle: '🔊 Vệ sinh loa',
    spkCleanSub: 'Âm trầm · 1 phút',
    spkLowTitle: '2 loa Trầm',
    spkHighTitle: '2 loa Cao',
    spkStopTitle: 'Tắt tiếng',
    spkStopSub: 'Dừng phát',
    spkLeftTitle: '🔊 Loa Trái',
    spkLeftSub: 'Kênh Left (L)',
    spkRightTitle: '🔊 Loa Phải',
    spkRightSub: 'Kênh Right (R)',
    spkBrushNote: 'Vệ sinh khe loa: dùng cọ lông mềm, chải nhẹ.',
    spkWarningHtml: '<strong>Âm lượng:</strong> Tăng bằng nút iPhone trước khi phát. Trang web không thể tự tăng âm lượng hệ thống; bấm “Tắt tiếng” để dừng ngay.',
    spkPlayingMsg: 'Đang phát tín hiệu âm thanh.',
    spkPlayingLongMsg: 'Đang phát âm trầm 1 phút. Hãy chỉnh âm lượng bằng nút iPhone; trang web không thể tự tăng âm lượng hệ thống.',
    panelGyroTitle: '6. Test Cảm biến xoay (Gyro)',
    gyroAlpha: 'Xoay (Alpha)',
    gyroBeta: 'Nghiêng dọc (Beta)',
    gyroGamma: 'Nghiêng ngang (Gamma)',
    btnGyroStart: 'Kích hoạt cảm biến xoay',
    btnGyroReading: 'Đang đọc cảm biến 3 trục...',
    panelCpuTitle: '7. Test CPU / GPU & Ép tải',
    cpuSingleLbl: 'CPU Đơn nhân',
    cpuSingleSub: '1 luồng',
    cpuMultiLbl: 'CPU Đa nhân',
    cpuThreadsSuffix: 'nhân logic',
    gpuFpsLbl: 'Đồ họa GPU 3D',
    cpuStabLbl: 'Ổn định tải SoC',
    cpuRatioSub: 'Hệ số nhân',
    cpuFpsNote: 'Lưu ý: FPS là số khung hình ứng dụng dựng được mỗi giây trong bài test GPU; không phải tần số quét vật lý của màn hình (Hz).',
    gpuBadgeWait: 'WebGL 3D: Chờ chạy',
    gpuBadgeRun: 'WebGL 3D: 6.000 tam giác',
    cpuChartTitle: 'Biểu đồ xung nhịp & độ ổn định',
    cpuChartPlaceholder: 'Bấm "Chấm điểm" hoặc "Ép tải CPU+GPU" để vẽ biểu đồ',
    readyText: 'Sẵn sàng',
    doneText: 'Hoàn tất ✓',
    cpuStatusDefaultHtml: '• <strong>Chấm điểm nhanh (5s):</strong> Đo CPU đơn/đa nhân + tốc độ khung hình GPU 3D.<br/>• <strong>Ép tải CPU+GPU (30s):</strong> Đẩy toàn bộ nhân CPU & GPU 3D lên 100% cùng lúc để test sập nguồn, reset do pin sụt áp hay quá nhiệt mainboard.',
    btnCpuBench: '⚡ Chấm điểm (5s)',
    btnCpuStress: '🔥 Ép tải CPU+GPU (30s)',
    btnGpuStart: '🎮 Test riêng GPU 3D',
    btnGpuStop: '⏹️ Dừng GPU 3D',
    btnStop: '⏹️ Dừng',
    panelNetTitle: '8. Test Mạng Wi-Fi & 4G',
    netPingLbl: 'Độ trễ Ping',
    netPingSub: 'Trung bình (ms)',
    netJitterLbl: 'Ổn định Jitter',
    netJitterSub: 'Dao động sóng',
    netDownLbl: 'Tải xuống (Down)',
    netUpLbl: 'Tải lên (Up)',
    netProgressTitle: 'Tiến độ kiểm tra kết nối',
    netStatusDefaultHtml: '• <strong>Đánh giá chất lượng sóng:</strong> Ping &lt; 50ms, Jitter &lt; 15ms, Download &gt; 25 Mbps và Upload &gt; 10 Mbps là Wi-Fi / 4G khỏe.<br/>• <strong>Mẹo test lỗi ăng-ten / IC Wi-Fi:</strong> Đặt máy ngay cạnh cục Wi-Fi của tiệm rồi bấm đo — nếu tốc độ thu/phát tụt thấp dưới 5 Mbps hoặc Jitter nhảy &gt; 40ms là mạch sóng/ăng-ten đang yếu. Có thể tắt Wi-Fi, bật 4G để test riêng ổ SIM.',
    btnNetStart: '📶 Bắt đầu đo Wi-Fi / 4G',
    btnNetAgain: '📶 Đo lại Wi-Fi / 4G',
    btnNetTesting: '⏳ Đang kiểm tra mạng...',
    reportModalTitle: 'Phiếu Kiểm Tra Chức Năng',
    reportInputPlaceholder: 'Nhập tên máy / IMEI (VD: iPhone 13 Pro Max - 8921)',
    btnCopyReport: 'Copy phiếu gửi khách',
    btnCopiedReport: 'Đã copy vào bộ nhớ tạm ✓',
    reportHeader: '📋 PHIẾU KIỂM TRA CHỨC NĂNG — TUICHECK',
    reportDevice: '📱 Thiết bị:',
    reportTime: '🕒 Thời gian:',
    reportPending: '⚪ Chưa kiểm tra',
    reportPass: '✅ ĐẠT',
    reportFail: '❌ LỖI',
    reportSummary: (p, t, f) => `Tổng kết: ${p}/${t} Đạt | ${f} Lỗi`,
    rotateTitle: 'Hãy xoay máy về chiều dọc',
    rotateSub: 'Trang này chỉ dùng ở chiều dọc. Nội dung vẫn giữ nguyên khi bạn xoay lại.',
    labels: {
      screen: 'Màn hình & Điểm chết',
      touch: 'Cảm ứng',
      camera: 'Camera Trước / Sau',
      mic: 'Micro thu âm',
      speaker: 'Loa trên & Loa dưới',
      gyro: 'Cảm biến xoay (Gyro)',
      cpu: 'Hiệu năng CPU / GPU & Ép tải',
      network: 'Mạng Wi-Fi & 4G'
    }
  },
  en: {
    appSubtitle: 'Hardware Self-Diagnostics',
    pwaBannerHtml: '💡 Add <strong>Tui Check</strong> to Home Screen: In Safari or Chrome, tap <strong>Share → Add to Home Screen → Add</strong>. Then open Tui Check from the Home Screen icon.<br>📱 Android: Open in Chrome → ⋮ → Install and create shortcut → Install.',
    themeLight: '🎨 Light',
    themeBlue: '🎨 Pro Blue',
    themeDark: '🎨 Dark',
    langCode: 'ENG',
    statusPending: 'Untested',
    statusPass: 'PASS ✓',
    statusFail: 'FAIL ✕',
    cardScreenTitle: 'Screen & Dead Pixels',
    cardScreenDesc: 'Red, Green, Blue, White, OLED Black',
    cardTouchTitle: 'Touchscreen',
    cardTouchDesc: 'Border grid & X diagonals',
    cardCameraTitle: 'Front / Rear Cameras',
    cardCameraDesc: 'Test each camera lens separately',
    cardMicTitle: 'Microphone',
    cardMicDesc: 'Live level & 10s record playback',
    cardSpeakerTitle: 'Top & Bottom Speakers',
    cardSpeakerDesc: 'Left / Right stereo channel test',
    cardGyroTitle: 'Gyroscope & Motion',
    cardGyroDesc: '3-axis orientation sensor',
    cardCpuTitle: 'CPU / GPU & Stress Test',
    cardCpuDesc: 'Multi-core CPU, WebGL 3D GPU & 100% power stability test',
    cardNetTitle: 'Wi-Fi & 4G Network Test',
    cardNetDesc: 'Measure Ping, Jitter, Download & Upload speeds',
    btnReload: 'Reload Page',
    confirmReload: 'Reload the page? Unsaved test results will be cleared.',
    btnExportReport: 'Export Report',
    authorSummary: 'Author Info',
    authorLabel: 'Author:',
    authorEmailLabel: 'Email:',
    authorDonateLabel: 'Support via MoMo',
    authorDonateNote: 'Your support helps fund future updates.',
    copyMomoBtn: 'Copy',
    copiedMomoBtn: 'Copied ✓',
    btnClose: 'Close',
    btnPass: 'PASS ✓',
    btnFail: 'FAIL ✕',
    panelScreenTitle: '1. Screen & Dead Pixel Test',
    panelScreenNote: 'The screen will fill with solid colors (Red, Green, Blue, White, Black, Gray). Tap anywhere to cycle colors.',
    btnStartColor: 'Start Fullscreen Color Test',
    colorLabels: [
      'Red (1/6) - Check dead pixels',
      'Green (2/6) - Check dead pixels',
      'Blue (3/6) - Check dead pixels',
      'White (4/6) - Check tint / backlight bleed',
      'Black (5/6) - Check bright OLED pixels',
      'Dark Gray (6/6) - Check uniformity / burn-in'
    ],
    panelTouchTitle: '2. Touchscreen Test',
    panelTouchNote1: 'Squares cover all 4 edges and 2 diagonal X paths, automatically offset below the notch / Dynamic Island.',
    panelTouchNote2: '<strong>Note:</strong> This test only covers the viewport area. Status bar, notch / Dynamic Island, and home bar may not register web touches.',
    touchSizeLabel: 'Cell size (custom):',
    touchStdSuffix: ' (Standard)',
    sizeSmall: 'Small (22px)',
    sizeStd: 'Std (30px)',
    sizeLarge: 'Large (40px)',
    btnTouchClassic: 'Classic',
    btnTouchModern: 'Modern',
    touchClear: 'Clear',
    touchDone: 'Done',
    touchFingers: 'fingers',
    panelCameraTitle: '3. Camera Lens Test',
    camLoading: 'Reading camera list...',
    camFsBtn: '🔍 Fullscreen',
    camFsClose: '✕ Exit',
    camRecBtnIdle: '🔴 Stress Record (unsaved)',
    camDefaultStatus: 'Select Front or Rear camera lens to preview.',
    camTestedTag: '✓ Opened',
    camKindBack: 'Main Rear',
    camKindUltra: 'Ultra Wide',
    camKindTele: 'Telephoto',
    camKindFront: 'Front Cam',
    camKindVirtual: 'Multi Cam',
    camKindDesk: 'Desk View',
    camKindUnknown: 'Camera',
    panelMicTitle: '4. Microphone Test',
    micLevelLabel: 'Input signal level:',
    micDefaultStatus: 'Opening microphone... Speak or tap near the bottom mic, then record 10s to check audio clarity.',
    micRecBtnIdle: '🎙️ Record 10s',
    micRecBtnAgain: '🎙️ Re-record 10s',
    micPlayBtnIdle: '▶️ Play',
    micPlayBtnStop: '⏹️ Stop',
    panelSpeakerTitle: '5. Stereo Speaker Test',
    spkCleanTitle: '🔊 Clean Speaker',
    spkCleanSub: 'Low tone · 1 min',
    spkLowTitle: 'Both Low',
    spkHighTitle: 'Both High',
    spkStopTitle: 'Stop Audio',
    spkStopSub: 'Mute',
    spkLeftTitle: '🔊 Left Speaker',
    spkLeftSub: 'Left Channel (L)',
    spkRightTitle: '🔊 Right Speaker',
    spkRightSub: 'Right Channel (R)',
    spkBrushNote: 'Speaker mesh care: gently brush with a soft-bristle brush.',
    spkWarningHtml: '<strong>Volume:</strong> Adjust using your phone buttons before playing. Web pages cannot change system volume; tap “Stop Audio” to mute.',
    spkPlayingMsg: 'Playing audio signal.',
    spkPlayingLongMsg: 'Playing 1-minute low tone. Use your phone volume buttons to adjust loudness.',
    panelGyroTitle: '6. Gyroscope Test',
    gyroAlpha: 'Rotate (Alpha)',
    gyroBeta: 'Tilt Y (Beta)',
    gyroGamma: 'Tilt X (Gamma)',
    btnGyroStart: 'Enable Gyroscope',
    btnGyroReading: 'Reading 3-axis sensor...',
    panelCpuTitle: '7. CPU / GPU & Stress Test',
    cpuSingleLbl: 'CPU Single-Core',
    cpuSingleSub: '1 thread',
    cpuMultiLbl: 'CPU Multi-Core',
    cpuThreadsSuffix: 'logical cores',
    gpuFpsLbl: 'GPU 3D Graphics',
    cpuStabLbl: 'SoC Stability',
    cpuRatioSub: 'Scaling ratio',
    cpuFpsNote: 'Note: FPS reflects frames rendered by the GPU benchmark per second, not the physical screen refresh rate (Hz).',
    gpuBadgeWait: 'WebGL 3D: Idle',
    gpuBadgeRun: 'WebGL 3D: 6,000 tris',
    cpuChartTitle: 'Performance & Stability Chart',
    cpuChartPlaceholder: 'Tap "Benchmark" or "Stress CPU+GPU" to plot',
    readyText: 'Ready',
    doneText: 'Done ✓',
    cpuStatusDefaultHtml: '• <strong>Benchmark (5s):</strong> Measures single/multi-core CPU & WebGL 3D FPS.<br/>• <strong>Stress CPU+GPU (30s):</strong> Pushes all CPU cores & GPU to 100% to check battery drop, thermal throttling, or resets.',
    btnCpuBench: '⚡ Benchmark (5s)',
    btnCpuStress: '🔥 Stress CPU+GPU (30s)',
    btnGpuStart: '🎮 GPU 3D Only',
    btnGpuStop: '⏹️ Stop GPU 3D',
    btnStop: '⏹️ Stop',
    panelNetTitle: '8. Wi-Fi & 4G Speed Test',
    netPingLbl: 'Ping Latency',
    netPingSub: 'Average (ms)',
    netJitterLbl: 'Jitter Stability',
    netJitterSub: 'Variance',
    netDownLbl: 'Download',
    netUpLbl: 'Upload',
    netProgressTitle: 'Connection Test Progress',
    netStatusDefaultHtml: '• <strong>Good signal:</strong> Ping &lt; 50ms, Jitter &lt; 15ms, Download &gt; 25 Mbps, Upload &gt; 10 Mbps.<br/>• <strong>Antenna / IC tip:</strong> Place the phone next to the router — speeds below 5 Mbps or Jitter &gt; 40ms may indicate weak Wi-Fi hardware. Turn off Wi-Fi to test 4G cellular.',
    btnNetStart: '📶 Start Wi-Fi / 4G Test',
    btnNetAgain: '📶 Test Again',
    btnNetTesting: '⏳ Testing network...',
    reportModalTitle: 'Diagnostic Report',
    reportInputPlaceholder: 'Device model / IMEI (e.g. iPhone 13 Pro Max - 8921)',
    btnCopyReport: 'Copy Report',
    btnCopiedReport: 'Copied to clipboard ✓',
    reportHeader: '📋 HARDWARE DIAGNOSTIC REPORT — TUICHECK',
    reportDevice: '📱 Device:',
    reportTime: '🕒 Time:',
    reportPending: '⚪ Untested',
    reportPass: '✅ PASS',
    reportFail: '❌ FAIL',
    reportSummary: (p, t, f) => `Summary: ${p}/${t} Pass | ${f} Fail`,
    rotateTitle: 'Please rotate to portrait',
    rotateSub: 'This app is designed for portrait mode. Your results stay safe.',
    labels: {
      screen: 'Screen & Dead Pixels',
      touch: 'Touchscreen',
      camera: 'Front / Rear Cameras',
      mic: 'Microphone',
      speaker: 'Top & Bottom Speakers',
      gyro: 'Gyroscope',
      cpu: 'CPU / GPU & Stress Test',
      network: 'Wi-Fi & 4G Network'
    }
  }
};

let currentLang = 'vi';

function tr(key) {
  return (I18N[currentLang] && I18N[currentLang][key] !== undefined) ? I18N[currentLang][key] : (I18N.vi[key] || '');
}

function applyLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'vi';
  document.documentElement.lang = currentLang;

  const langBtn = document.getElementById('langToggleBtn');
  if (langBtn) {
    setLangBtnContent(langBtn, currentLang);
    langBtn.setAttribute('aria-label', currentLang === 'vi' ? 'Ngôn ngữ: Tiếng Việt' : 'Language: English');
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (I18N[currentLang][key] !== undefined) {
      el.textContent = I18N[currentLang][key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (I18N[currentLang][key] !== undefined) {
      el.innerHTML = I18N[currentLang][key];
    }
  });

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn && themes[currentThemeIdx]) {
    themeBtn.textContent = tr(themes[currentThemeIdx].labelKey);
  }

  Object.keys(testResults).forEach(key => {
    const badge = document.getElementById(`badge-${key}`);
    if (!badge) return;
    if (testResults[key] === true) badge.textContent = tr('statusPass');
    else if (testResults[key] === false) badge.textContent = tr('statusFail');
    else badge.textContent = tr('statusPending');
  });

  const devInput = document.getElementById('deviceModelInput');
  if (devInput) devInput.placeholder = tr('reportInputPlaceholder');

  const copyMomo = document.getElementById('copyMomoBtn');
  if (copyMomo && !copyMomo.classList.contains('copied')) copyMomo.textContent = tr('copyMomoBtn');

  const copyRep = document.getElementById('copyReportBtn');
  if (copyRep) copyRep.textContent = tr('btnCopyReport');

  const btnRec = document.getElementById('btnRecord10s');
  if (btnRec && !isMicRecording) btnRec.textContent = micPlaybackUrl ? tr('micRecBtnAgain') : tr('micRecBtnIdle');

  const btnPlay = document.getElementById('btnPlayRecord');
  if (btnPlay && !btnPlay.classList.contains('playing')) btnPlay.textContent = tr('micPlayBtnIdle');

  const btnGyro = document.getElementById('btnGyroPerm');
  if (btnGyro) btnGyro.textContent = tr('btnGyroStart');

  const btnGpu = document.getElementById('btnGpuToggle');
  if (btnGpu) btnGpu.textContent = gpuState.running ? tr('btnGpuStop') : tr('btnGpuStart');

  const btnNet = document.getElementById('btnNetStart');
  if (btnNet && !netState.running) btnNet.textContent = netState.pingMs !== null ? tr('btnNetAgain') : tr('btnNetStart');

  const btnCamRec = document.getElementById('btnCamStressRec');
  if (btnCamRec && !isCamStressRecording) btnCamRec.textContent = tr('camRecBtnIdle');

  const threadsLbl = document.getElementById('cpuThreadsLbl');
  if (threadsLbl) threadsLbl.textContent = `${cpuState.threads} ${tr('cpuThreadsSuffix')}`;

  const cpuTimer = document.getElementById('cpuTimerText');
  if (cpuTimer && !cpuState.running && cpuState.history.length === 0) cpuTimer.textContent = tr('readyText');

  const netStep = document.getElementById('netStepText');
  if (netStep && !netState.running && netState.pingMs === null) netStep.textContent = tr('readyText');

  const gpuLeft = document.getElementById('gpuBadgeLeft');
  if (gpuLeft && !gpuState.running && gpuState.avgFps === 0) gpuLeft.textContent = tr('gpuBadgeWait');

  onSlideCellSize(customCellSize);
  updateTouchHUD();
  drawCpuChart();
  renderCameraButtons(camSelectedId);
  if (document.getElementById('reportModal').classList.contains('open')) generateReportText();

  try { localStorage.setItem('diag_lang', currentLang); } catch (e) {}
}

function toggleLang() {
  applyLang(currentLang === 'vi' ? 'en' : 'vi');
}

function confirmReloadPage() {
  if (window.confirm(tr('confirmReload'))) window.location.reload();
}

const themes = [
  { id: 'light', className: '', labelKey: 'themeLight', themeColor: '#f2f2f7' },
  { id: 'blue', className: 'theme-blue', labelKey: 'themeBlue', themeColor: '#e0f2fe' },
  { id: 'dark', className: 'theme-dark', labelKey: 'themeDark', themeColor: '#05070c' }
];
let currentThemeIdx = 0;

function applyTheme(idx) {
  currentThemeIdx = idx;
  const t = themes[idx];
  const htmlEl = document.documentElement;
  const bodyEl = document.body;

  htmlEl.classList.remove('theme-blue', 'theme-dark');
  bodyEl.classList.remove('theme-blue', 'theme-dark');

  if (t.className) {
    htmlEl.classList.add(t.className);
    bodyEl.classList.add(t.className);
  }

  document.getElementById('themeToggleBtn').textContent = tr(t.labelKey);
  const metaTheme = document.getElementById('metaThemeColor');
  if (metaTheme) metaTheme.setAttribute('content', t.themeColor);

  try { localStorage.setItem('diag_theme_id', t.id); } catch (e) {}
}

function cycleTheme() {
  applyTheme((currentThemeIdx + 1) % themes.length);
}

try {
  const savedTheme = localStorage.getItem('diag_theme_id');
  const foundIdx = themes.findIndex(t => t.id === savedTheme);
  if (foundIdx >= 0) applyTheme(foundIdx);
} catch (e) {}

async function copyMomoNumber() {
  const momoNum = '0779737392';
  const btn = document.getElementById('copyMomoBtn');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(momoNum);
    } else {
      throw new Error('no-clipboard');
    }
  } catch (err) {
    const tmp = document.createElement('textarea');
    tmp.value = momoNum;
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    tmp.style.userSelect = 'text';
    tmp.style.webkitUserSelect = 'text';
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    document.body.removeChild(tmp);
  }
  if (btn) {
    btn.classList.add('copied');
    btn.textContent = tr('copiedMomoBtn');
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.textContent = tr('copyMomoBtn');
    }, 2000);
  }
}

const isStandalone = window.navigator.standalone === true || (window.matchMedia && ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay'].some(m => window.matchMedia('(display-mode: ' + m + ')').matches));
if (!isStandalone && /iPhone|iPad|iPod|Android/.test(navigator.userAgent)) {
  document.getElementById('pwaBanner').style.display = 'block';
}

const testResults = {
  screen: null,
  touch: null,
  camera: null,
  mic: null,
  speaker: null,
  gyro: null,
  cpu: null,
  network: null
};

// --- 7. Test CPU / GPU WebGL & Ép tải ---
const cpuState = {
  threads: Math.max(2, Math.min(16, navigator.hardwareConcurrency || 4)),
  running: false,
  workers: [],
  workerUrl: null,
  tickTimer: null,
  history: [],
  singleScore: 0,
  multiScore: 0,
  stabilityPct: null
};

const gpuState = {
  running: false,
  rafId: null,
  gl: null,
  program: null,
  vertexCount: 0,
  uAngleLoc: null,
  uTimeLoc: null,
  angle: 0,
  lastFpsTime: 0,
  frameCounter: 0,
  currentFps: 0,
  fpsSamples: [],
  avgFps: 0
};

function initGpuEngine() {
  if (gpuState.gl && gpuState.program) return true;
  const canvas = document.getElementById('gpuWebglCanvas');
  if (!canvas) return false;
  const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'high-performance' })
          || canvas.getContext('experimental-webgl');
  if (!gl) {
    document.getElementById('gpuBadgeLeft').textContent = currentLang === 'en' ? 'WebGL not supported' : 'WebGL không hỗ trợ';
    return false;
  }

  const vsSrc = `
    attribute vec3 aPos;
    attribute vec3 aCol;
    uniform float uAngle;
    uniform float uTime;
    varying vec3 vCol;
    void main() {
      float c = cos(uAngle + aPos.z * 2.2);
      float s = sin(uAngle + aPos.z * 2.2);
      vec3 p = aPos;
      p.xy = mat2(c, -s, s, c) * p.xy;
      float wave = sin(uTime * 3.0 + p.x * 6.0 + p.y * 6.0) * 0.08;
      p.z += wave;
      float zScale = 1.0 / (1.8 + p.z);
      gl_Position = vec4(p.x * zScale * 0.65, p.y * zScale * 1.45, p.z * 0.5, 1.0);
      gl_PointSize = max(1.5, 4.0 * zScale);
      vCol = aCol * (0.75 + 0.35 * sin(uTime * 2.0 + aPos.z * 5.0));
    }
  `;

  const fsSrc = `
    precision mediump float;
    varying vec3 vCol;
    void main() {
      gl_FragColor = vec4(vCol, 0.92);
    }
  `;

  function compileShader(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl.FRAGMENT_SHADER, fsSrc);
  if (!vs || !fs) return false;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

  const triCount = 6000;
  const vertsPerTri = 3;
  const totalVerts = triCount * vertsPerTri;
  const data = new Float32Array(totalVerts * 6);

  let ptr = 0;
  for (let t = 0; t < triCount; t++) {
    const layer = (t / triCount) * 2 - 1;
    const baseAngle = t * 0.37;
    const radius = 0.25 + ((t * 17) % 100) / 110;
    const cx = Math.cos(baseAngle) * radius;
    const cy = Math.sin(baseAngle) * radius;
    const size = 0.055;

    const r = 0.2 + 0.8 * ((t * 13) % 100) / 100;
    const g = 0.45 + 0.55 * ((t * 29) % 100) / 100;
    const b = 0.75 + 0.25 * ((t * 43) % 100) / 100;

    for (let v = 0; v < 3; v++) {
      const va = baseAngle + (v * Math.PI * 2) / 3;
      data[ptr++] = cx + Math.cos(va) * size;
      data[ptr++] = cy + Math.sin(va) * size;
      data[ptr++] = layer;
      data[ptr++] = r;
      data[ptr++] = g;
      data[ptr++] = b;
    }
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

  const stride = 6 * 4;
  const aPos = gl.getAttribLocation(prog, 'aPos');
  const aCol = gl.getAttribLocation(prog, 'aCol');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, stride, 0);
  gl.enableVertexAttribArray(aCol);
  gl.vertexAttribPointer(aCol, 3, gl.FLOAT, false, stride, 3 * 4);

  gl.useProgram(prog);
  gl.enable(gl.DEPTH_TEST);

  gpuState.gl = gl;
  gpuState.program = prog;
  gpuState.vertexCount = totalVerts;
  gpuState.uAngleLoc = gl.getUniformLocation(prog, 'uAngle');
  gpuState.uTimeLoc = gl.getUniformLocation(prog, 'uTime');
  return true;
}

function startGpuStressLoop() {
  if (gpuState.running) return;
  if (!initGpuEngine()) return;

  gpuState.running = true;
  gpuState.lastFpsTime = performance.now();
  gpuState.frameCounter = 0;
  gpuState.fpsSamples = [];

  const btnGpu = document.getElementById('btnGpuToggle');
  if (btnGpu) {
    btnGpu.classList.add('playing');
    btnGpu.textContent = tr('btnGpuStop');
  }
  document.getElementById('gpuBadgeLeft').textContent = tr('gpuBadgeRun');

  function renderLoop(now) {
    if (!gpuState.running) return;
    const gl = gpuState.gl;
    gpuState.angle += 0.025;
    gpuState.frameCounter++;

    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(0.04, 0.06, 0.11, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.uniform1f(gpuState.uAngleLoc, gpuState.angle);
    gl.uniform1f(gpuState.uTimeLoc, now * 0.001);
    gl.drawArrays(gl.TRIANGLES, 0, gpuState.vertexCount);

    const dt = now - gpuState.lastFpsTime;
    if (dt >= 500) {
      const fps = Math.round((gpuState.frameCounter * 1000) / dt);
      gpuState.currentFps = fps;
      gpuState.fpsSamples.push(fps);
      const sum = gpuState.fpsSamples.reduce((a, b) => a + b, 0);
      gpuState.avgFps = Math.round(sum / gpuState.fpsSamples.length);

      document.getElementById('gpuBadgeRight').textContent = `${fps} FPS`;
      document.getElementById('gpuFpsVal').textContent = `${gpuState.avgFps} FPS`;
      document.getElementById('gpuRenderSub').textContent = currentLang === 'en' ? `Now: ${fps} FPS` : `Hiện tại: ${fps} FPS`;

      gpuState.frameCounter = 0;
      gpuState.lastFpsTime = now;
    }

    gpuState.rafId = requestAnimationFrame(renderLoop);
  }

  gpuState.rafId = requestAnimationFrame(renderLoop);
}

function stopGpuStressLoop() {
  gpuState.running = false;
  if (gpuState.rafId) {
    cancelAnimationFrame(gpuState.rafId);
    gpuState.rafId = null;
  }
  const btnGpu = document.getElementById('btnGpuToggle');
  if (btnGpu) {
    btnGpu.classList.remove('playing');
    btnGpu.textContent = tr('btnGpuStart');
  }
  const badgeLeft = document.getElementById('gpuBadgeLeft');
  if (badgeLeft && gpuState.avgFps > 0) {
    badgeLeft.textContent = `WebGL 3D: Avg ${gpuState.avgFps} FPS`;
  } else if (badgeLeft) {
    badgeLeft.textContent = tr('gpuBadgeWait');
  }
}

function toggleGpuOnly() {
  if (gpuState.running) stopGpuStressLoop();
  else startGpuStressLoop();
}

function createCpuWorkerBlobUrl() {
  if (cpuState.workerUrl) return cpuState.workerUrl;
  const code = `
    let active = false;
    function burnSlice(durationMs) {
      const end = performance.now() + durationMs;
      let ops = 0;
      let acc = 1.0001;
      while (performance.now() < end) {
        for (let i = 1; i <= 4000; i++) {
          acc = Math.sin(acc + i) * Math.cos(i * 0.5) + Math.sqrt(i + 17);
          if (acc > 10000) acc = 1.0001;
        }
        ops += 4;
      }
      return ops;
    }
    self.onmessage = function(e) {
      if (e.data === 'start') {
        active = true;
        function loop() {
          if (!active) return;
          const ops = burnSlice(160);
          self.postMessage({ ops: ops });
          setTimeout(loop, 0);
        }
        loop();
      } else if (e.data === 'stop') {
        active = false;
      }
    };
  `;
  cpuState.workerUrl = URL.createObjectURL(new Blob([code], { type: 'application/javascript' }));
  return cpuState.workerUrl;
}

function initCpuPanel() {
  document.getElementById('cpuThreadsLbl').textContent = `${cpuState.threads} ${tr('cpuThreadsSuffix')}`;
  drawCpuChart();
}

function stopCpuWorkers() {
  cpuState.running = false;
  if (cpuState.tickTimer) {
    clearInterval(cpuState.tickTimer);
    cpuState.tickTimer = null;
  }
  cpuState.workers.forEach(w => {
    try {
      w.postMessage('stop');
      w.terminate();
    } catch (e) {}
  });
  cpuState.workers = [];

  const btnBench = document.getElementById('btnCpuBench');
  const btnStress = document.getElementById('btnCpuStress');
  const btnStop = document.getElementById('btnCpuStop');
  if (btnBench) btnBench.disabled = false;
  if (btnStress) btnStress.disabled = false;
  if (btnStop) btnStop.style.display = 'none';
}

function stopAllSocTests() {
  stopCpuWorkers();
  stopGpuStressLoop();
}

function drawCpuChart() {
  const canvas = document.getElementById('cpuChartCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const data = cpuState.history;
  if (!data.length) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(tr('cpuChartPlaceholder'), w / 2, h / 2 + 4);
    return;
  }

  const maxVal = Math.max(...data, 1);
  const padX = 10;
  const padY = 12;
  const plotW = w - padX * 2;
  const plotH = h - padY * 2;
  const slotW = plotW / Math.max(data.length, 10);
  const barW = Math.max(4, slotW * 0.68);

  data.forEach((val, idx) => {
    const ratio = val / maxVal;
    const barH = Math.max(4, ratio * plotH);
    const x = padX + idx * slotW;
    const y = h - padY - barH;
    ctx.fillStyle = ratio >= 0.8 ? '#16a34a' : (ratio >= 0.65 ? '#f59e0b' : '#dc2626');
    ctx.fillRect(x, y, barW, barH);
  });
}

function updateSocCardSummary() {
  const descEl = document.getElementById('cpuCardDesc');
  const summaryParts = [
    cpuState.singleScore ? `${currentLang === 'en' ? '1C' : 'Đơn'}: ${cpuState.singleScore}` : '',
    cpuState.multiScore ? `${currentLang === 'en' ? 'MC' : 'Đa'}: ${cpuState.multiScore}` : '',
    gpuState.avgFps ? `GPU: ${gpuState.avgFps} FPS` : '',
    cpuState.stabilityPct !== null ? `${currentLang === 'en' ? 'Stab' : 'Ổn định'}: ${cpuState.stabilityPct}%` : ''
  ].filter(Boolean);
  if (descEl && summaryParts.length) {
    descEl.textContent = summaryParts.join(' • ');
  }
}

function startCpuRun(mode) {
  stopAllSocTests();
  cpuState.running = true;
  cpuState.history = [];
  drawCpuChart();
  startGpuStressLoop();

  const btnBench = document.getElementById('btnCpuBench');
  const btnStress = document.getElementById('btnCpuStress');
  const btnStop = document.getElementById('btnCpuStop');
  const timerText = document.getElementById('cpuTimerText');
  const statusText = document.getElementById('cpuStatusText');

  btnBench.disabled = true;
  btnStress.disabled = true;
  btnStop.style.display = 'inline-flex';

  const url = createCpuWorkerBlobUrl();
  const totalSec = mode === 'bench' ? 5 : 30;
  const singlePhaseSec = mode === 'bench' ? 2 : 0;

  let elapsedSec = 0;
  let secOps = 0;
  let singleOpsSum = 0;
  let multiOpsSum = 0;
  let multiSecCount = 0;

  function spawnWorkers(count) {
    cpuState.workers.forEach(w => { try { w.terminate(); } catch (e) {} });
    cpuState.workers = [];
    for (let i = 0; i < count; i++) {
      const w = new Worker(url);
      w.onmessage = (e) => {
        if (e.data && e.data.ops) secOps += e.data.ops;
      };
      w.postMessage('start');
      cpuState.workers.push(w);
    }
  }

  if (singlePhaseSec > 0) {
    spawnWorkers(1);
    timerText.textContent = `0/${totalSec}s`;
    statusText.textContent = currentLang === 'en'
      ? '⏳ Running Single-Core CPU (1 thread) + WebGL 3D GPU...'
      : '⏳ Đang đo CPU Đơn nhân (1 luồng) + GPU 3D WebGL...';
  } else {
    spawnWorkers(cpuState.threads);
    timerText.textContent = `0/${totalSec}s`;
    statusText.textContent = currentLang === 'en'
      ? `🔥 Stressing all ${cpuState.threads} CPU cores + GPU 3D at 100% for 30s...`
      : `🔥 Đang ép tải 100% toàn bộ ${cpuState.threads} nhân CPU + GPU 3D trong 30 giây...`;
  }

  cpuState.tickTimer = setInterval(() => {
    if (!cpuState.running) return;
    elapsedSec++;

    if (singlePhaseSec > 0 && elapsedSec <= singlePhaseSec) {
      singleOpsSum += secOps;
      const curSingle = Math.round(singleOpsSum / elapsedSec);
      cpuState.singleScore = curSingle;
      document.getElementById('cpuSingleVal').textContent = curSingle.toLocaleString();

      if (elapsedSec === singlePhaseSec) {
        spawnWorkers(cpuState.threads);
        statusText.textContent = currentLang === 'en'
          ? `⚡ Running Multi-Core CPU (${cpuState.threads} threads) + GPU 3D...`
          : `⚡ Đang đo CPU Đa nhân (${cpuState.threads} luồng) + GPU 3D...`;
      }
    } else {
      multiSecCount++;
      multiOpsSum += secOps;
      cpuState.history.push(secOps);
      drawCpuChart();

      const avgMulti = Math.round(multiOpsSum / multiSecCount);
      cpuState.multiScore = avgMulti;
      document.getElementById('cpuMultiVal').textContent = avgMulti.toLocaleString();

      if (cpuState.singleScore > 0) {
        const ratio = (avgMulti / cpuState.singleScore).toFixed(1);
        document.getElementById('cpuRatioSub').textContent = currentLang === 'en' ? `${ratio}x single-core` : `Gấp ${ratio}x đơn nhân`;
      }

      if (cpuState.history.length >= 2) {
        const peak = Math.max(...cpuState.history);
        const tailSlice = cpuState.history.slice(-Math.min(3, cpuState.history.length));
        const tailAvg = tailSlice.reduce((a, b) => a + b, 0) / tailSlice.length;
        const stab = Math.min(100, Math.round((tailAvg / Math.max(peak, 1)) * 100));
        cpuState.stabilityPct = stab;
        document.getElementById('cpuStabilityVal').textContent = `${stab}%`;
      }
    }

    secOps = 0;
    timerText.textContent = `${elapsedSec}/${totalSec}s`;

    if (elapsedSec >= totalSec) {
      stopAllSocTests();
      timerText.textContent = tr('doneText');
      updateSocCardSummary();

      const finalStab = cpuState.stabilityPct !== null ? cpuState.stabilityPct : 100;
      if (cpuState.stabilityPct !== null && cpuState.stabilityPct < 75) {
        statusText.textContent = currentLang === 'en'
          ? `⚠️ Done! Stability ${cpuState.stabilityPct}% (possible thermal throttling under heavy load).`
          : `⚠️ Hoàn tất! Độ ổn định đạt ${cpuState.stabilityPct}% (máy có hiện tượng nóng hoặc hạ xung khi tải nặng).`;
      } else {
        statusText.textContent = currentLang === 'en'
          ? `✅ Done! CPU + GPU stable (${finalStab}% · ${gpuState.avgFps} FPS), no reset or freeze.`
          : `✅ Hoàn tất! CPU + GPU ổn định (${finalStab}% · ${gpuState.avgFps} FPS), không sập nguồn hay treo máy.`;
      }
    }
  }, 1000);
}

// --- 8. Test Mạng Wi-Fi & 4G ---
const netState = {
  running: false,
  abortCtrl: null,
  pingMs: null,
  jitterMs: null,
  downMbps: null,
  upMbps: null
};

function stopNetworkTest() {
  netState.running = false;
  if (netState.abortCtrl) {
    try { netState.abortCtrl.abort(); } catch (e) {}
    netState.abortCtrl = null;
  }
  const btn = document.getElementById('btnNetStart');
  if (btn) {
    btn.disabled = false;
    btn.textContent = tr('btnNetAgain');
  }
}

function updateNetCardSummary() {
  const descEl = document.getElementById('netCardDesc');
  const parts = [
    netState.pingMs !== null ? `Ping: ${netState.pingMs}ms` : '',
    netState.jitterMs !== null ? `Jitter: ${netState.jitterMs}ms` : '',
    netState.downMbps !== null ? `Down: ${netState.downMbps} Mbps` : '',
    netState.upMbps !== null ? `Up: ${netState.upMbps} Mbps` : ''
  ].filter(Boolean);
  if (descEl && parts.length) descEl.textContent = parts.join(' • ');
}

async function startNetworkTest() {
  if (netState.running) return;
  if (!navigator.onLine) {
    document.getElementById('netStatusText').textContent = currentLang === 'en'
      ? '❌ Device is offline. Please enable Wi-Fi or 4G first.'
      : '❌ Thiết bị đang ngoại tuyến (Offline). Hãy bật Wi-Fi hoặc 4G trước khi đo.';
    return;
  }

  netState.running = true;
  netState.abortCtrl = new AbortController();
  const signal = netState.abortCtrl.signal;

  const btn = document.getElementById('btnNetStart');
  const stepText = document.getElementById('netStepText');
  const fill = document.getElementById('netProgressFill');
  const statusText = document.getElementById('netStatusText');

  btn.disabled = true;
  btn.textContent = tr('btnNetTesting');
  fill.style.width = '5%';

  const pingEndpoints = [
    'https://www.cloudflare.com/cdn-cgi/trace',
    'https://1.1.1.1/cdn-cgi/trace',
    window.location.href.split('#')[0]
  ];

  async function probeOnce(idx) {
    const base = pingEndpoints[idx % pingEndpoints.length];
    const sep = base.includes('?') ? '&' : '?';
    const url = `${base}${sep}_t=${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const t0 = performance.now();
    await fetch(url, { mode: 'no-cors', cache: 'no-store', signal });
    return performance.now() - t0;
  }

  try {
    stepText.textContent = currentLang === 'en' ? 'Connecting...' : 'Kết nối máy chủ...';
    await probeOnce(0);
    if (!netState.running) return;

    const samples = [];
    for (let i = 0; i < 6; i++) {
      if (!netState.running) return;
      stepText.textContent = `Ping (${i + 1}/6)...`;
      fill.style.width = `${10 + i * 6}%`;
      const ms = await probeOnce(i);
      samples.push(ms);
    }

    const avgPing = Math.round(samples.reduce((a, b) => a + b, 0) / samples.length);
    let diffSum = 0;
    for (let i = 1; i < samples.length; i++) diffSum += Math.abs(samples[i] - samples[i - 1]);
    const jitter = samples.length > 1 ? Math.round(diffSum / (samples.length - 1)) : 0;

    netState.pingMs = avgPing;
    netState.jitterMs = jitter;
    document.getElementById('netPingVal').textContent = `${avgPing} ms`;
    document.getElementById('netPingSub').textContent = currentLang === 'en'
      ? (avgPing <= 50 ? 'Fast' : (avgPing <= 110 ? 'Average' : 'High'))
      : (avgPing <= 50 ? 'Phản hồi nhanh' : (avgPing <= 110 ? 'Trung bình' : 'Trễ cao'));
    document.getElementById('netJitterVal').textContent = `${jitter} ms`;
    document.getElementById('netJitterSub').textContent = currentLang === 'en'
      ? (jitter <= 15 ? 'Stable' : (jitter <= 35 ? 'Minor' : 'Unstable'))
      : (jitter <= 15 ? 'Sóng ổn định' : (jitter <= 35 ? 'Dao động nhẹ' : 'Chập chờn'));

    stepText.textContent = currentLang === 'en' ? 'Testing Download...' : 'Đo tốc độ tải xuống (Down)...';
    fill.style.width = '54%';

    let downMbps = null;
    try {
      const dlUrl = `https://speed.cloudflare.com/__down?bytes=5000000&_t=${Date.now()}`;
      const tStart = performance.now();
      const resp = await fetch(dlUrl, { cache: 'no-store', signal });
      const blob = await resp.blob();
      const elapsedSec = Math.max(0.05, (performance.now() - tStart) / 1000);
      downMbps = Number((((blob.size || 5000000) * 8) / (elapsedSec * 1000000)).toFixed(1));
    } catch (dlErr) {
      if (dlErr && dlErr.name === 'AbortError') return;
      const selfUrl = `${window.location.href.split('#')[0]}?_dl=${Date.now()}`;
      const tStart = performance.now();
      const resp = await fetch(selfUrl, { cache: 'no-store', signal });
      const txt = await resp.text();
      const elapsedSec = Math.max(0.02, (performance.now() - tStart) / 1000);
      downMbps = Number(((Math.max(txt.length, 35000) * 8) / (elapsedSec * 1000000)).toFixed(1));
    }

    if (!netState.running) return;
    netState.downMbps = downMbps;
    document.getElementById('netDownVal').textContent = `${downMbps} Mbps`;
    document.getElementById('netDownSub').textContent = currentLang === 'en'
      ? (downMbps >= 25 ? 'Strong' : (downMbps >= 8 ? 'Good' : 'Weak'))
      : (downMbps >= 25 ? 'Thu sóng khỏe' : (downMbps >= 8 ? 'Đủ dùng' : 'Thu sóng yếu'));

    stepText.textContent = currentLang === 'en' ? 'Testing Upload...' : 'Đo tốc độ tải lên (Up)...';
    fill.style.width = '80%';

    let upMbps = null;
    const uploadBytes = 2000000;
    const payload = new Uint8Array(uploadBytes);
    for (let i = 0; i < payload.length; i += 4096) payload[i] = (i >> 8) & 0xff;

    try {
      const upUrl = `https://speed.cloudflare.com/__up?_t=${Date.now()}`;
      const tUpStart = performance.now();
      await fetch(upUrl, { method: 'POST', body: payload, cache: 'no-store', signal });
      const upElapsedSec = Math.max(0.05, (performance.now() - tUpStart) / 1000);
      upMbps = Number(((uploadBytes * 8) / (upElapsedSec * 1000000)).toFixed(1));
    } catch (upErr) {
      if (upErr && upErr.name === 'AbortError') return;
      const fallbackBytes = 524288;
      const fallbackUrl = `${window.location.href.split('#')[0]}?_up=${Date.now()}`;
      const tUpStart = performance.now();
      await fetch(fallbackUrl, { method: 'POST', mode: 'no-cors', body: payload.subarray(0, fallbackBytes), cache: 'no-store', signal });
      const upElapsedSec = Math.max(0.03, (performance.now() - tUpStart) / 1000);
      upMbps = Number(((fallbackBytes * 8) / (upElapsedSec * 1000000)).toFixed(1));
    }

    if (!netState.running) return;
    netState.upMbps = upMbps;
    document.getElementById('netUpVal').textContent = `${upMbps} Mbps`;
    document.getElementById('netUpSub').textContent = currentLang === 'en'
      ? (upMbps >= 10 ? 'Strong' : (upMbps >= 3 ? 'Good' : 'Weak'))
      : (upMbps >= 10 ? 'Phát sóng khỏe' : (upMbps >= 3 ? 'Đủ dùng' : 'Phát sóng yếu'));

    fill.style.width = '100%';
    stepText.textContent = tr('doneText');
    updateNetCardSummary();

    if (downMbps < 5 || upMbps < 2 || avgPing > 130 || jitter > 40) {
      statusText.textContent = currentLang === 'en'
        ? `⚠️ Weak or unstable signal (Ping ${avgPing}ms · Jitter ${jitter}ms · Down ${downMbps} / Up ${upMbps} Mbps). Compare with another device nearby.`
        : `⚠️ Sóng yếu hoặc chập chờn (Ping ${avgPing}ms · Jitter ${jitter}ms · Down ${downMbps} / Up ${upMbps} Mbps). Hãy đối chiếu với máy khác cạnh cùng router Wi-Fi để xác định lỗi ăng-ten / IC Wi-Fi.`;
    } else {
      statusText.textContent = currentLang === 'en'
        ? `✅ Connection stable (Ping ${avgPing}ms · Jitter ${jitter}ms · Down ${downMbps} / Up ${upMbps} Mbps).`
        : `✅ Kết nối mạng ổn định (Ping ${avgPing}ms · Jitter ${jitter}ms · Down ${downMbps} / Up ${upMbps} Mbps), thu phát sóng bình thường.`;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    stepText.textContent = currentLang === 'en' ? 'Connection error' : 'Lỗi kết nối';
    statusText.textContent = currentLang === 'en'
      ? '❌ Could not reach test server. Check Wi-Fi / 4G connection.'
      : '❌ Không thể kết nối máy chủ đo mạng. Kiểm tra lại Wi-Fi / 4G hoặc IC sóng trên máy.';
  } finally {
    stopNetworkTest();
  }
}

// --- 4. Test Micro ---
let currentStream = null;
let micAudioCtx = null;
let micAnalyser = null;
let micAnalyserData = null;
let micAnimId = null;
let micProcessorNode = null;
let micSilentGainNode = null;
let micSourceNode = null;
let isMicMonitoring = false;
let isMicRecording = false;
let micRecordedChunks = [];
let micRecordedSamples = 0;
let micRecordTimer = null;
let micPlaybackAudio = null;
let micPlaybackUrl = null;
let micSessionId = 0;

function isMicPanelOpen() {
  const panel = document.getElementById('panel-mic');
  return !!(panel && panel.classList.contains('active'));
}

function stopMicLevelMonitor() {
  isMicMonitoring = false;
  if (micAnimId !== null) {
    cancelAnimationFrame(micAnimId);
    micAnimId = null;
  }
  const bar = document.getElementById('micBar');
  const txt = document.getElementById('micLevelText');
  if (bar) bar.style.width = '0%';
  if (txt) txt.textContent = '0%';
}

function updateMicLevel() {
  if (!isMicMonitoring || !micAnalyser || !micAnalyserData || !isMicPanelOpen()) {
    stopMicLevelMonitor();
    return;
  }
  micAnalyser.getByteFrequencyData(micAnalyserData);
  let sum = 0;
  let peak = 0;
  for (let i = 0; i < micAnalyserData.length; i++) {
    const v = micAnalyserData[i];
    sum += v;
    if (v > peak) peak = v;
  }
  const avgNorm = sum / micAnalyserData.length / 128;
  const peakNorm = peak / 255;
  const percent = Math.min(100, Math.round(Math.max(avgNorm * 1.15, peakNorm * 0.72) * 100));

  const bar = document.getElementById('micBar');
  const txt = document.getElementById('micLevelText');
  if (bar) bar.style.width = percent + '%';
  if (txt) txt.textContent = percent + '%';

  micAnimId = requestAnimationFrame(updateMicLevel);
}

function startMicLevelMonitor() {
  if (!micAnalyser || !micAnalyserData || !isMicPanelOpen()) return;
  if (isMicMonitoring && micAnimId !== null) return;
  isMicMonitoring = true;
  updateMicLevel();
}

function teardownMicAudioGraph() {
  stopMicLevelMonitor();
  if (micProcessorNode) { try { micProcessorNode.onaudioprocess = null; micProcessorNode.disconnect(); } catch (e) {} micProcessorNode = null; }
  if (micSilentGainNode) { try { micSilentGainNode.disconnect(); } catch (e) {} micSilentGainNode = null; }
  if (micSourceNode) { try { micSourceNode.disconnect(); } catch (e) {} micSourceNode = null; }
  if (micAnalyser) { try { micAnalyser.disconnect(); } catch (e) {} micAnalyser = null; }
  micAnalyserData = null;
  if (micAudioCtx) { const c = micAudioCtx; micAudioCtx = null; try { c.close().catch(() => {}); } catch (e) {} }
  if (currentStream) { currentStream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} }); currentStream = null; }
}

function stopMicPlayback() {
  if (micPlaybackAudio) {
    try {
      micPlaybackAudio.onended = null;
      micPlaybackAudio.onerror = null;
      micPlaybackAudio.pause();
      micPlaybackAudio.src = '';
      micPlaybackAudio.load();
    } catch (e) {}
    micPlaybackAudio = null;
  }
  const btnPlay = document.getElementById('btnPlayRecord');
  if (btnPlay) {
    btnPlay.classList.remove('playing');
    btnPlay.textContent = tr('micPlayBtnIdle');
  }
}

function cleanupMicRecording() {
  isMicRecording = false;
  if (micRecordTimer) { clearInterval(micRecordTimer); micRecordTimer = null; }
  stopMicPlayback();
  if (micPlaybackUrl) { try { URL.revokeObjectURL(micPlaybackUrl); } catch (e) {} micPlaybackUrl = null; }
  micRecordedChunks = [];
  micRecordedSamples = 0;
  const btnRec = document.getElementById('btnRecord10s');
  const btnPlay = document.getElementById('btnPlayRecord');
  if (btnRec) {
    btnRec.classList.remove('recording');
    btnRec.disabled = false;
    btnRec.textContent = tr('micRecBtnIdle');
  }
  if (btnPlay) btnPlay.disabled = true;
}

function stopHardwareStreams() {
  micSessionId++;
  camReqId++;
  stopCamStressRecord();
  toggleCameraFullscreen(false);
  stopAllSocTests();
  stopNetworkTest();
  if (currentStream) { currentStream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} }); currentStream = null; }
  const videoEl = document.getElementById('camPreview');
  if (videoEl) { videoEl.srcObject = null; videoEl.classList.remove('mirror'); }
  cleanupMicRecording();
  teardownMicAudioGraph();
  stopTone();
  window.removeEventListener('deviceorientation', handleOrientation);
  const btnGyro = document.getElementById('btnGyroPerm');
  if (btnGyro) btnGyro.textContent = tr('btnGyroStart');
}

async function ensureMicInputReady(forRecording = false) {
  const mySession = micSessionId;
  const statusEl = document.getElementById('micStatus');

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (statusEl) statusEl.textContent = currentLang === 'en' ? 'Browser does not support mic recording (HTTPS required).' : 'Trình duyệt không hỗ trợ ghi âm micro (hãy mở qua HTTPS).';
    return false;
  }

  if (micAudioCtx && currentStream && micAnalyser && micAudioCtx.state !== 'closed') {
    if (micAudioCtx.state === 'suspended') { try { await micAudioCtx.resume(); } catch (e) {} }
    if (mySession !== micSessionId || !isMicPanelOpen()) return false;
    if (!forRecording && !isMicRecording) startMicLevelMonitor();
    return true;
  }

  teardownMicAudioGraph();
  if (statusEl && !forRecording) statusEl.textContent = currentLang === 'en' ? 'Requesting microphone permission...' : 'Đang xin quyền & khởi tạo micro...';

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      video: false
    });
    if (mySession !== micSessionId || !isMicPanelOpen()) { stream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} }); return false; }

    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContextCtor();
    if (ctx.state === 'suspended') { try { await ctx.resume(); } catch (e) {} }
    if (mySession !== micSessionId || !isMicPanelOpen()) { try { ctx.close().catch(() => {}); } catch (e) {} stream.getTracks().forEach(t => { try { t.stop(); } catch (e) {} }); return false; }

    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.65;
    const dataArr = new Uint8Array(analyser.frequencyBinCount);
    source.connect(analyser);

    const processor = ctx.createScriptProcessor(4096, 1, 1);
    const silentGain = ctx.createGain();
    silentGain.gain.value = 0;

    processor.onaudioprocess = (e) => {
      if (!isMicRecording) return;
      const input = e.inputBuffer.getChannelData(0);
      const copy = new Float32Array(input.length);
      copy.set(input);
      micRecordedChunks.push(copy);
      micRecordedSamples += copy.length;
    };

    source.connect(processor);
    processor.connect(silentGain);
    silentGain.connect(ctx.destination);

    currentStream = stream;
    micAudioCtx = ctx;
    micSourceNode = source;
    micAnalyser = analyser;
    micAnalyserData = dataArr;
    micProcessorNode = processor;
    micSilentGainNode = silentGain;

    if (!forRecording && !isMicRecording) {
      startMicLevelMonitor();
      if (statusEl) {
        statusEl.textContent = currentLang === 'en'
          ? 'Microphone is active! Speak or tap near the bottom edge, or tap Record 10s.'
          : 'Micro đang hoạt động! Hãy nói hoặc gõ nhẹ cạnh đáy máy, hoặc bấm Ghi âm 10 giây.';
      }
    }
    return true;
  } catch (err) {
    if (mySession !== micSessionId || !isMicPanelOpen()) return false;
    stopMicLevelMonitor();
    const errName = err && err.name ? err.name : '';
    if (statusEl) {
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
        statusEl.textContent = currentLang === 'en' ? 'Microphone permission denied. Allow access in browser settings and retry.' : 'Chưa có quyền truy cập Micro. Hãy cấp quyền Micro trong cài đặt trình duyệt/điện thoại rồi thử lại.';
      } else {
        statusEl.textContent = (currentLang === 'en' ? 'Cannot open microphone: ' : 'Không thể mở Micro: ') + (err && err.message ? err.message : '');
      }
    }
    return false;
  }
}

function startMic() {
  stopMicPlayback();
  return ensureMicInputReady(false);
}

function encodeRecordedWav(chunks, totalSamples, sampleRate) {
  const bytesPerSample = 2;
  const dataSize = totalSamples * bytesPerSample;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => { for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i)); };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * bytesPerSample, true);
  view.setUint16(32, bytesPerSample, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let c = 0; c < chunks.length; c++) {
    const chunk = chunks[c];
    for (let i = 0; i < chunk.length; i++) {
      const clamped = Math.max(-1, Math.min(1, chunk[i] * 1.35));
      view.setInt16(offset, Math.round(clamped * 32767), true);
      offset += 2;
    }
  }
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

async function startMicRecord10s() {
  if (isMicRecording || !isMicPanelOpen()) return;
  const mySession = micSessionId;
  stopMicPlayback();
  if (micPlaybackUrl) { try { URL.revokeObjectURL(micPlaybackUrl); } catch (e) {} micPlaybackUrl = null; }

  const ready = await ensureMicInputReady(true);
  if (!ready || mySession !== micSessionId || !isMicPanelOpen()) return;

  micRecordedChunks = [];
  micRecordedSamples = 0;
  isMicRecording = true;
  startMicLevelMonitor();

  const btnRec = document.getElementById('btnRecord10s');
  const btnPlay = document.getElementById('btnPlayRecord');
  const statusEl = document.getElementById('micStatus');

  if (btnRec) { btnRec.classList.add('recording'); btnRec.disabled = true; }
  if (btnPlay) btnPlay.disabled = true;

  const startTime = performance.now();
  const totalMs = 10000;
  const recLbl = currentLang === 'en' ? '🔴 Recording' : '🔴 Đang ghi';
  if (btnRec) btnRec.textContent = `${recLbl} (10.0s)`;
  if (statusEl) statusEl.textContent = currentLang === 'en' ? 'Recording 10s... Speak or tap gently near the microphone.' : 'Đang thu âm 10 giây... Hãy nói thử hoặc gõ nhẹ vào micro.';

  if (micRecordTimer) { clearInterval(micRecordTimer); micRecordTimer = null; }
  micRecordTimer = setInterval(() => {
    if (!isMicRecording || mySession !== micSessionId || !isMicPanelOpen()) { clearInterval(micRecordTimer); micRecordTimer = null; return; }
    const elapsed = performance.now() - startTime;
    const remain = Math.max(0, (totalMs - elapsed) / 1000);
    if (btnRec) btnRec.textContent = `${recLbl} (${remain.toFixed(1)}s)`;
    if (elapsed >= totalMs) {
      clearInterval(micRecordTimer);
      micRecordTimer = null;
      finishMicRecord10s();
    }
  }, 100);
}

function finishMicRecord10s() {
  if (!isMicRecording && !micRecordTimer) return;
  isMicRecording = false;
  if (micRecordTimer) { clearInterval(micRecordTimer); micRecordTimer = null; }

  const sampleRate = micAudioCtx ? micAudioCtx.sampleRate : 44100;
  const chunksCopy = micRecordedChunks.slice();
  const totalSamples = micRecordedSamples;
  teardownMicAudioGraph();

  const btnRec = document.getElementById('btnRecord10s');
  const btnPlay = document.getElementById('btnPlayRecord');
  const statusEl = document.getElementById('micStatus');

  if (btnRec) {
    btnRec.classList.remove('recording');
    btnRec.disabled = false;
    btnRec.textContent = tr('micRecBtnAgain');
  }

  if (totalSamples > 0 && chunksCopy.length > 0) {
    micPlaybackUrl = encodeRecordedWav(chunksCopy, totalSamples, sampleRate);
    if (btnPlay) btnPlay.disabled = false;
    if (statusEl) statusEl.textContent = currentLang === 'en' ? 'Recorded 10s! Tap "Play" to listen for distortion or static.' : 'Đã ghi xong 10 giây! Bấm "Phát lại" để nghe thử tiếng thu có bị rè hay nghẹt không.';
  } else {
    if (btnPlay) btnPlay.disabled = true;
    if (statusEl) statusEl.textContent = currentLang === 'en' ? 'No audio captured. Please try recording again.' : 'Không thu được dữ liệu âm thanh. Hãy thử bấm Ghi âm lại.';
  }
}

function playMicRecording() {
  if (!micPlaybackUrl || !isMicPanelOpen()) return;
  if (micPlaybackAudio && !micPlaybackAudio.paused) {
    stopMicPlayback();
    return;
  }

  if (isMicRecording) finishMicRecord10s();
  else teardownMicAudioGraph();
  stopMicPlayback();

  const btnPlay = document.getElementById('btnPlayRecord');
  const statusEl = document.getElementById('micStatus');

  const audio = new Audio(micPlaybackUrl);
  audio.playsInline = true;
  micPlaybackAudio = audio;

  if (btnPlay) {
    btnPlay.classList.add('playing');
    btnPlay.textContent = tr('micPlayBtnStop');
  }
  if (statusEl) statusEl.textContent = currentLang === 'en' ? 'Playing recorded audio...' : 'Đang phát lại đoạn ghi âm 10 giây...';

  audio.onended = () => {
    if (micPlaybackAudio === audio) stopMicPlayback();
    if (isMicPanelOpen()) {
      if (statusEl) statusEl.textContent = currentLang === 'en' ? 'Playback finished! Tap Play again or mark PASS/FAIL.' : 'Phát xong! Bấm "Phát lại" để nghe thêm, "Ghi lại 10 giây" hoặc chọn ĐẠT / LỖI.';
      ensureMicInputReady(false);
    }
  };

  audio.onerror = () => {
    if (micPlaybackAudio === audio) stopMicPlayback();
    if (statusEl && isMicPanelOpen()) statusEl.textContent = currentLang === 'en' ? 'Cannot play audio.' : 'Không phát được đoạn ghi âm.';
  };

  audio.play().catch((err) => {
    if (micPlaybackAudio === audio) stopMicPlayback();
    if (statusEl && isMicPanelOpen()) statusEl.textContent = (err && err.message ? err.message : err);
  });
}

function openTest(name) {
  stopHardwareStreams();
  document.getElementById('homeSection').style.display = 'none';
  document.getElementById('pwaBanner').style.display = 'none';
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  const targetPanel = document.getElementById(`panel-${name}`);
  if (targetPanel) targetPanel.classList.add('active');
  document.body.classList.toggle('allow-rotate', name === 'gyro');

  if (name === 'camera') {
    camSelectedId = null;
    camTestedIds.clear();
    renderCameraButtons(null);
    openSelectedCamera();
  }
  if (name === 'mic') startMic();
  if (name === 'cpu') initCpuPanel();
}

function closeAllTests() {
  stopHardwareStreams();
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.body.classList.remove('allow-rotate');
  document.getElementById('homeSection').style.display = 'block';
  if (!isStandalone && /iPhone|iPad|iPod|Android/.test(navigator.userAgent)) {
    document.getElementById('pwaBanner').style.display = 'block';
  }
}

function setStatus(name, isPassed) {
  testResults[name] = isPassed;
  const card = document.getElementById(`card-${name}`);
  const badge = document.getElementById(`badge-${name}`);
  card.classList.remove('passed', 'failed');
  if (isPassed) {
    card.classList.add('passed');
    badge.textContent = tr('statusPass');
  } else {
    card.classList.add('failed');
    badge.textContent = tr('statusFail');
  }
  closeAllTests();
}

function formatDateTime(date) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}

function generateReportText() {
  const deviceName = document.getElementById('deviceModelInput').value.trim();
  const nowStr = formatDateTime(new Date());
  const labels = tr('labels');

  let passCount = 0;
  let failCount = 0;
  const lines = [];
  const totalItems = Object.keys(testResults).length;

  lines.push(tr('reportHeader'));
  if (deviceName) lines.push(`${tr('reportDevice')} ${deviceName}`);
  lines.push(`${tr('reportTime')} ${nowStr}`);
  lines.push('--------------------------------');

  Object.keys(testResults).forEach((key, index) => {
    const val = testResults[key];
    let statusStr = tr('reportPending');
    if (val === true) { statusStr = tr('reportPass'); passCount++; }
    else if (val === false) { statusStr = tr('reportFail'); failCount++; }

    let extra = '';
    if (key === 'cpu' && (cpuState.singleScore || cpuState.multiScore || gpuState.avgFps)) {
      const pts = [
        cpuState.singleScore ? `${currentLang === 'en' ? '1C' : 'Đơn'} ${cpuState.singleScore}` : '',
        cpuState.multiScore ? `${currentLang === 'en' ? 'MC' : 'Đa'} ${cpuState.multiScore}` : '',
        gpuState.avgFps ? `GPU ${gpuState.avgFps} FPS` : '',
        cpuState.stabilityPct !== null ? `${currentLang === 'en' ? 'Stab' : 'Ổn định'} ${cpuState.stabilityPct}%` : ''
      ].filter(Boolean).join(', ');
      if (pts) extra = ` (${pts})`;
    } else if (key === 'network' && (netState.pingMs !== null || netState.downMbps !== null || netState.upMbps !== null)) {
      const netPts = [
        netState.pingMs !== null ? `Ping ${netState.pingMs}ms` : '',
        netState.jitterMs !== null ? `Jitter ${netState.jitterMs}ms` : '',
        netState.downMbps !== null ? `Down ${netState.downMbps} Mbps` : '',
        netState.upMbps !== null ? `Up ${netState.upMbps} Mbps` : ''
      ].filter(Boolean).join(', ');
      if (netPts) extra = ` (${netPts})`;
    }
    lines.push(`${index + 1}. ${labels[key]}: ${statusStr}${extra}`);
  });

  lines.push('--------------------------------');
  lines.push(tr('reportSummary')(passCount, totalItems, failCount));
  document.getElementById('reportTextarea').value = lines.join('\n');
}

function openReportModal() {
  generateReportText();
  document.getElementById('copyReportBtn').textContent = tr('btnCopyReport');
  document.getElementById('reportModal').classList.add('open');
}

function closeReportModal() {
  document.getElementById('reportModal').classList.remove('open');
}

async function copyReportText() {
  const textarea = document.getElementById('reportTextarea');
  const copyBtn = document.getElementById('copyReportBtn');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(textarea.value);
    } else {
      throw new Error('no-clipboard');
    }
  } catch (err) {
    textarea.select();
    textarea.setSelectionRange(0, 99999);
    document.execCommand('copy');
  }
  copyBtn.textContent = tr('btnCopiedReport');
  setTimeout(() => { copyBtn.textContent = tr('btnCopyReport'); }, 2500);
}

// --- 1. Test Màn hình ---
const testColorHexes = ['#ff0000', '#00ff00', '#0000ff', '#ffffff', '#000000', '#404040'];
let colorIdx = 0;
let colorHintTimer = null;

function lockFullViewport(enable) {
  document.documentElement.classList.toggle('lock-scroll', enable);
  document.body.classList.toggle('lock-scroll', enable);
}

function startColorTest() {
  colorIdx = 0;
  document.getElementById('mainContainer').style.display = 'none';
  lockFullViewport(true);
  document.getElementById('colorOverlay').style.display = 'flex';
  applyColor();
}

function applyColor() {
  const overlay = document.getElementById('colorOverlay');
  const hint = document.getElementById('colorHint');
  overlay.style.background = testColorHexes[colorIdx];
  hint.textContent = tr('colorLabels')[colorIdx] || '';
  hint.classList.remove('color-hint-hidden');
  if (colorHintTimer) clearTimeout(colorHintTimer);
  colorHintTimer = setTimeout(() => {
    hint.classList.add('color-hint-hidden');
    colorHintTimer = null;
  }, 1400);
}

function nextColor() {
  colorIdx++;
  if (colorIdx >= testColorHexes.length) {
    if (colorHintTimer) { clearTimeout(colorHintTimer); colorHintTimer = null; }
    document.getElementById('colorOverlay').style.display = 'none';
    lockFullViewport(false);
    document.getElementById('mainContainer').style.display = 'block';
  } else {
    applyColor();
  }
}

// --- 2. Test Cảm ứng ---
const gridCanvas = document.getElementById('gridCanvas');
const gridCtx = gridCanvas.getContext('2d');
const lineCanvas = document.getElementById('lineCanvas');
const lineCtx = lineCanvas.getContext('2d');
const touchStats = document.getElementById('touchStats');
const floatingBar = document.getElementById('touchFloatingBar');
const safeAreaProbe = document.getElementById('safeAreaProbe');
const activeTouches = {};
const TOUCH_GAP_MS = 120;
const SUB_GRID = 3;

let touchMode = 'classic';
let customCellSize = 30;
let targetBoxes = [];
let screenW = 0;
let screenH = 0;
let safeTopInset = 0;
let safeBottomInset = 0;
let currentFingers = 0;

function readSafeInsets() {
  if (!safeAreaProbe) return { top: 0, bottom: 0 };
  const cs = getComputedStyle(safeAreaProbe);
  const top = Math.max(0, Math.round(parseFloat(cs.height) || 0));
  const bottom = Math.max(0, Math.round(parseFloat(cs.paddingBottom) || 0));
  return {
    top: (!top && isStandalone && /iPhone/.test(navigator.userAgent)) ? 44 : top,
    bottom: (!bottom && isStandalone && /iPhone/.test(navigator.userAgent)) ? 24 : bottom
  };
}

function onSlideCellSize(val) {
  const sizePx = parseInt(val, 10) || 30;
  customCellSize = sizePx;
  const suffix = sizePx === 30 ? tr('touchStdSuffix') : '';
  const lbl = document.getElementById('cellSizeLabel');
  if (lbl) lbl.textContent = `${sizePx}px${suffix}`;
  document.querySelectorAll('.size-opt').forEach(btn => btn.classList.remove('active'));
  const presetBtn = document.getElementById(`sizeOpt-${sizePx}`);
  if (presetBtn) presetBtn.classList.add('active');
}

function setTouchCellSize(sizePx) {
  document.getElementById('cellSizeSlider').value = sizePx;
  onSlideCellSize(sizePx);
}

function createTouchBox(x, y, w, h) {
  return { x, y, w, h, subHits: new Array(SUB_GRID * SUB_GRID).fill(false), hit: false };
}

function buildTouchBoxes(w, h, size, topOffset = 0, bottomOffset = 0, mode = 'classic') {
  const boxes = [];
  const clampedTop = Math.max(0, Math.min(topOffset, Math.max(0, h - size * 4)));
  const clampedBottom = Math.max(0, Math.min(bottomOffset, Math.max(0, h - clampedTop - size * 4)));
  const usableH = Math.max(size * 4, h - clampedTop - clampedBottom);

  const cols = Math.max(5, Math.round(w / size));
  const rows = Math.max(8, Math.round(usableH / size));
  const boxW = w / cols;
  const boxH = usableH / rows;

  if (mode === 'modern') {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) boxes.push(createTouchBox(c * boxW, clampedTop + r * boxH, boxW, boxH));
    }
    return boxes;
  }

  for (let c = 0; c < cols; c++) {
    boxes.push(createTouchBox(c * boxW, clampedTop, boxW, boxH));
    boxes.push(createTouchBox(c * boxW, clampedTop + (rows - 1) * boxH, boxW, boxH));
  }
  for (let r = 1; r < rows - 1; r++) {
    boxes.push(createTouchBox(0, clampedTop + r * boxH, boxW, boxH));
    boxes.push(createTouchBox((cols - 1) * boxW, clampedTop + r * boxH, boxW, boxH));
  }

  const innerLeft = boxW;
  const innerRight = w - boxW;
  const innerTop = clampedTop + boxH;
  const innerBottom = clampedTop + usableH - boxH;
  const innerW = innerRight - innerLeft;
  const innerH = innerBottom - innerTop;
  const diagBoxW = boxW;
  const diagCount = Math.max(4, Math.round(innerH / (boxH * 0.45)));
  const diagBoxH = innerH / diagCount;
  const travelX = Math.max(0, innerW - diagBoxW);

  for (let i = 0; i < diagCount; i++) {
    const t = diagCount > 1 ? (i / (diagCount - 1)) : 0.5;
    const y = innerTop + i * diagBoxH;
    const x1 = innerLeft + t * travelX;
    boxes.push(createTouchBox(x1, y, diagBoxW, diagBoxH));
    const x2 = innerLeft + (1 - t) * travelX;
    if (Math.abs(x2 - x1) < diagBoxW * 0.85) boxes[boxes.length - 1].x = (x1 + x2) / 2;
    else boxes.push(createTouchBox(x2, y, diagBoxW, diagBoxH));
  }
  return boxes;
}

function measureOverlaySize(overlay) {
  const rect = overlay.getBoundingClientRect();
  return {
    width: Math.round(rect.width || window.innerWidth || document.documentElement.clientWidth || 390),
    height: Math.round(rect.height || window.innerHeight || document.documentElement.clientHeight || 844)
  };
}

function startTouchTest(mode = 'classic') {
  touchMode = mode === 'modern' ? 'modern' : 'classic';
  document.getElementById('mainContainer').style.display = 'none';
  lockFullViewport(true);

  const overlay = document.getElementById('touchOverlay');
  overlay.style.display = 'block';
  overlay.style.background = touchMode === 'modern' ? '#eff6ff' : '#ffffff';

  const dim = measureOverlaySize(overlay);
  screenW = dim.width;
  screenH = dim.height;
  const insets = readSafeInsets();
  safeTopInset = insets.top;
  safeBottomInset = insets.bottom;

  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  gridCanvas.width = Math.round(screenW * dpr);
  gridCanvas.height = Math.round(screenH * dpr);
  gridCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  lineCanvas.width = Math.round(screenW * dpr);
  lineCanvas.height = Math.round(screenH * dpr);
  lineCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  resetTouchGrid();
}

function resetTouchGrid() {
  targetBoxes = buildTouchBoxes(screenW, screenH, customCellSize, safeTopInset, safeBottomInset, touchMode);
  currentFingers = 0;
  for (let key in activeTouches) delete activeTouches[key];
  floatingBar.classList.remove('faded');
  lineCtx.clearRect(0, 0, screenW, screenH);
  redrawTouchBoard();
  updateTouchHUD();
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function getBoxHitCount(b) {
  if (b.hit) return SUB_GRID * SUB_GRID;
  let count = 0;
  for (let i = 0; i < b.subHits.length; i++) if (b.subHits[i]) count++;
  return count;
}

function redrawTouchBoard() {
  const isModern = touchMode === 'modern';
  gridCtx.fillStyle = isModern ? '#eff6ff' : '#ffffff';
  gridCtx.fillRect(0, 0, screenW, screenH);

  if (!isModern) {
    for (let i = 0; i < targetBoxes.length; i++) {
      const b = targetBoxes[i];
      gridCtx.fillStyle = b.hit ? '#00ff00' : '#ffffff';
      gridCtx.fillRect(b.x, b.y, b.w, b.h);
      gridCtx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
      gridCtx.lineWidth = 1;
      gridCtx.strokeRect(b.x, b.y, b.w, b.h);
    }
    return;
  }

  const fullFill = '#007aff';
  const partialFill = '#bfdbfe';
  const subHitFill = '#2563eb';
  const emptyFill = '#dbeafe';
  const strokeColor = 'rgba(0, 122, 255, 0.35)';
  const gap = 2;

  for (let i = 0; i < targetBoxes.length; i++) {
    const b = targetBoxes[i];
    const gx = b.x + gap;
    const gy = b.y + gap;
    const gw = Math.max(2, b.w - gap * 2);
    const gh = Math.max(2, b.h - gap * 2);
    const radius = Math.min(5, gw / 3, gh / 3);
    const subCount = getBoxHitCount(b);
    const totalSubs = SUB_GRID * SUB_GRID;

    drawRoundedRect(gridCtx, gx, gy, gw, gh, radius);
    gridCtx.fillStyle = (b.hit || subCount >= totalSubs) ? fullFill : (subCount > 0 ? partialFill : emptyFill);
    gridCtx.fill();

    if (!b.hit && subCount > 0 && subCount < totalSubs) {
      const sw = gw / SUB_GRID;
      const sh = gh / SUB_GRID;
      gridCtx.fillStyle = subHitFill;
      for (let sr = 0; sr < SUB_GRID; sr++) {
        for (let sc = 0; sc < SUB_GRID; sc++) {
          if (b.subHits[sr * SUB_GRID + sc]) {
            gridCtx.fillRect(gx + sc * sw + 0.5, gy + sr * sh + 0.5, Math.max(1, sw - 1), Math.max(1, sh - 1));
          }
        }
      }
      drawRoundedRect(gridCtx, gx, gy, gw, gh, radius);
    }

    gridCtx.strokeStyle = strokeColor;
    gridCtx.lineWidth = 1;
    gridCtx.stroke();
  }
}

function finalizeBoxIfComplete(b) {
  if (b.hit) return;
  for (let i = 0; i < b.subHits.length; i++) if (!b.subHits[i]) return;
  b.hit = true;
}

function markSubCellAt(b, x, y) {
  if (b.hit || x < b.x || x > b.x + b.w || y < b.y || y > b.y + b.h) return false;
  const sc = Math.max(0, Math.min(SUB_GRID - 1, Math.floor(((x - b.x) / Math.max(1, b.w)) * SUB_GRID)));
  const sr = Math.max(0, Math.min(SUB_GRID - 1, Math.floor(((y - b.y) / Math.max(1, b.h)) * SUB_GRID)));
  const idx = sr * SUB_GRID + sc;
  if (b.subHits[idx]) return false;
  b.subHits[idx] = true;
  finalizeBoxIfComplete(b);
  return true;
}

function markCellAt(x, y) {
  let changed = false;
  for (let i = 0; i < targetBoxes.length; i++) {
    const b = targetBoxes[i];
    if (!b.hit && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      if (touchMode === 'modern') { if (markSubCellAt(b, x, y)) changed = true; }
      else { b.hit = true; changed = true; }
    }
  }
  return changed;
}

function segmentHitsBox(x1, y1, x2, y2, b) {
  const dx = x2 - x1, dy = y2 - y1;
  const p = [-dx, dx, -dy, dy];
  const q = [x1 - b.x, b.x + b.w - x1, y1 - b.y, b.y + b.h - y1];
  let t0 = 0, t1 = 1;
  for (let i = 0; i < 4; i++) {
    if (p[i] === 0) { if (q[i] < 0) return false; }
    else {
      const r = q[i] / p[i];
      if (p[i] < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
      else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
  }
  return true;
}

function markSegment(x1, y1, x2, y2) {
  if (touchMode === 'modern') {
    let changed = false;
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.ceil(dist / 4));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      if (markCellAt(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)) changed = true;
    }
    return changed;
  }
  let changed = false;
  for (let i = 0; i < targetBoxes.length; i++) {
    const b = targetBoxes[i];
    if (!b.hit && segmentHitsBox(x1, y1, x2, y2, b)) { b.hit = true; changed = true; }
  }
  return changed;
}

function updateTouchHUD() {
  if (touchMode === 'modern') {
    let hitUnits = 0;
    for (let i = 0; i < targetBoxes.length; i++) hitUnits += getBoxHitCount(targetBoxes[i]);
    const totalUnits = targetBoxes.length * SUB_GRID * SUB_GRID;
    const pct = totalUnits > 0 ? Math.round((hitUnits / totalUnits) * 100) : 0;
    touchStats.textContent = `${pct}% | ${currentFingers} ${tr('touchFingers')}`;
    return;
  }
  let filled = 0;
  for (let i = 0; i < targetBoxes.length; i++) if (targetBoxes[i].hit) filled++;
  const pct = targetBoxes.length > 0 ? Math.round((filled / targetBoxes.length) * 100) : 0;
  touchStats.textContent = `${pct}% | ${currentFingers} ${tr('touchFingers')}`;
}

function stopTouchTest() {
  document.getElementById('touchOverlay').style.display = 'none';
  lockFullViewport(false);
  document.getElementById('mainContainer').style.display = 'block';
}

lineCanvas.addEventListener('touchstart', (e) => {
  e.preventDefault();
  floatingBar.classList.add('faded');
  currentFingers = e.touches.length;
  let changed = false;
  for (let t of e.changedTouches) {
    activeTouches[t.identifier] = { x: t.clientX, y: t.clientY, t: e.timeStamp };
    if (markCellAt(t.clientX, t.clientY)) changed = true;
    if (touchMode === 'classic') {
      lineCtx.beginPath();
      lineCtx.arc(t.clientX, t.clientY, 2.5, 0, Math.PI * 2);
      lineCtx.fillStyle = '#000000';
      lineCtx.fill();
    }
  }
  if (changed) redrawTouchBoard();
  updateTouchHUD();
}, { passive: false });

lineCanvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  currentFingers = e.touches.length;
  let changed = false;
  for (let t of e.changedTouches) {
    const prev = activeTouches[t.identifier];
    const continuous = prev && (e.timeStamp - prev.t) <= TOUCH_GAP_MS;
    if (continuous) { if (markSegment(prev.x, prev.y, t.clientX, t.clientY)) changed = true; }
    else { if (markCellAt(t.clientX, t.clientY)) changed = true; }
    if (prev && touchMode === 'classic') {
      lineCtx.beginPath();
      lineCtx.moveTo(prev.x, prev.y);
      lineCtx.lineTo(t.clientX, t.clientY);
      lineCtx.strokeStyle = '#000000';
      lineCtx.lineWidth = 3;
      lineCtx.lineCap = 'round';
      lineCtx.lineJoin = 'round';
      lineCtx.stroke();
    }
    activeTouches[t.identifier] = { x: t.clientX, y: t.clientY, t: e.timeStamp };
  }
  if (changed) redrawTouchBoard();
  updateTouchHUD();
}, { passive: false });

function handleTouchEnd(e) {
  e.preventDefault();
  currentFingers = e.touches.length;
  if (currentFingers === 0) floatingBar.classList.remove('faded');
  for (let t of e.changedTouches) delete activeTouches[t.identifier];
  updateTouchHUD();
}

lineCanvas.addEventListener('touchend', handleTouchEnd, { passive: false });
lineCanvas.addEventListener('touchcancel', handleTouchEnd, { passive: false });

// --- 3. Test Camera ---
let camSelectedId = null;
let camReqId = 0;
let camList = [];
const camTestedIds = new Set();
let camStressRecorder = null;
let camStressTimer = null;
let camStressFallbackInterval = null;
let camStressSeconds = 0;
let isCamStressRecording = false;

function formatClockMMSS(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

function updateCamStressUI() {
  const timerBadge = document.getElementById('camRecTimer');
  const clockText = document.getElementById('camRecClock');
  const btn = document.getElementById('btnCamStressRec');

  if (!isCamStressRecording) {
    if (timerBadge) timerBadge.classList.remove('active', 'safe');
    if (clockText) clockText.textContent = '00:00';
    if (btn) { btn.classList.remove('recording', 'safe-passed'); btn.textContent = tr('camRecBtnIdle'); }
    return;
  }

  const timeStr = formatClockMMSS(camStressSeconds);
  const passed10Min = camStressSeconds >= 600;
  if (timerBadge) { timerBadge.classList.add('active'); timerBadge.classList.toggle('safe', passed10Min); }
  if (clockText) clockText.textContent = passed10Min ? `✓ ${timeStr}` : timeStr;
  if (btn) {
    btn.classList.toggle('recording', !passed10Min);
    btn.classList.toggle('safe-passed', passed10Min);
    btn.textContent = passed10Min
      ? (currentLang === 'en' ? `🟢 Over 10m (${timeStr}) · Stop` : `🟢 Đã vượt 10p (${timeStr}) · Bấm để dừng`)
      : (currentLang === 'en' ? `⏹️ Stop (${timeStr} / 10:00)` : `⏹️ Dừng quay test (${timeStr} / 10:00)`);
  }
}

function stopCamStressRecord() {
  isCamStressRecording = false;
  if (camStressTimer) { clearInterval(camStressTimer); camStressTimer = null; }
  if (camStressFallbackInterval) { clearInterval(camStressFallbackInterval); camStressFallbackInterval = null; }
  if (camStressRecorder) { try { if (camStressRecorder.state !== 'inactive') camStressRecorder.stop(); } catch (e) {} camStressRecorder = null; }
  camStressSeconds = 0;
  updateCamStressUI();
}

function startCamStressRecord() {
  if (!currentStream) {
    showCamStatus(currentLang === 'en' ? 'Please wait for the camera to open first.' : 'Vui lòng đợi camera mở lên rồi mới bấm Quay test.', true);
    return;
  }
  stopCamStressRecord();
  isCamStressRecording = true;
  camStressSeconds = 0;
  updateCamStressUI();

  if (typeof MediaRecorder !== 'undefined') {
    try {
      const rec = new MediaRecorder(currentStream);
      rec.ondataavailable = () => {};
      rec.onerror = () => {};
      rec.start(1000);
      camStressRecorder = rec;
    } catch (err) { camStressRecorder = null; }
  }

  if (!camStressRecorder) {
    const videoEl = document.getElementById('camPreview');
    const offCanvas = document.createElement('canvas');
    offCanvas.width = 640;
    offCanvas.height = 360;
    const offCtx = offCanvas.getContext('2d');
    camStressFallbackInterval = setInterval(() => {
      if (!isCamStressRecording || !videoEl || videoEl.readyState < 2) return;
      try { offCtx.drawImage(videoEl, 0, 0, offCanvas.width, offCanvas.height); offCtx.getImageData(0, 0, 64, 64); } catch (e) {}
    }, 33);
  }

  showCamStatus(currentLang === 'en'
    ? '🔴 Recording stress test (unsaved) · Red for first 10 min, then green.'
    : '🔴 Đang quay test ép tải (không lưu file) · Mốc 10 phút đầu màu đỏ, sau đó chuyển xanh lá.');

  camStressTimer = setInterval(() => {
    if (!isCamStressRecording) return;
    camStressSeconds++;
    updateCamStressUI();
    if (camStressSeconds === 600) {
      showCamStatus(currentLang === 'en' ? '🟢 Passed 10-minute mark!' : '🟢 Đã vượt mốc 10 phút an toàn! Tiếp tục đếm giờ nếu muốn test thêm.');
    }
  }, 1000);
}

function toggleCamStressRecord() {
  if (isCamStressRecording) {
    const lastedStr = formatClockMMSS(camStressSeconds);
    stopCamStressRecord();
    showCamStatus(currentLang === 'en' ? `Stopped stress record (${lastedStr}).` : `Đã dừng quay test (tổng thời gian chạy: ${lastedStr}).`);
  } else {
    startCamStressRecord();
  }
}

function toggleCameraFullscreen(forceState) {
  const box = document.getElementById('camVideoBox');
  if (!box) return;
  const next = typeof forceState === 'boolean' ? forceState : !box.classList.contains('fullscreen');
  box.classList.toggle('fullscreen', next);
  document.documentElement.classList.toggle('lock-scroll', next);
  document.body.classList.toggle('lock-scroll', next);
}

const CAM_RE = {
  desk: /desk|mặt bàn/i,
  front: /front|user|selfie|truedepth|facetime|trước/i,
  ultra: /ultra|siêu rộng|0[.,]5\s?x/i,
  tele: /tele|viễn|\b[235]\s?x\b/i,
  virtual: /dual|triple|multi|logical|kép/i
};

const CAM_KIND_INFO = {
  back:    { icon: '📷', nameKey: 'camKindBack', order: 0 },
  ultra:   { icon: '🔍', nameKey: 'camKindUltra', order: 1 },
  tele:    { icon: '🔭', nameKey: 'camKindTele', order: 2 },
  front:   { icon: '🤳', nameKey: 'camKindFront', order: 3 },
  virtual: { icon: '🔀', nameKey: 'camKindVirtual', order: 4 },
  desk:    { icon: '🖥️', nameKey: 'camKindDesk', order: 5 },
  unknown: { icon: '📷', nameKey: 'camKindUnknown', order: 6 }
};

const camSleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

function classifyCam(label) {
  const l = (label || '').trim();
  if (!l) return 'unknown';
  if (CAM_RE.desk.test(l)) return 'desk';
  if (CAM_RE.front.test(l)) return 'front';
  if (CAM_RE.ultra.test(l)) return 'ultra';
  if (CAM_RE.tele.test(l)) return 'tele';
  if (CAM_RE.virtual.test(l)) return 'virtual';
  return 'back';
}

async function readCameraList() {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return [];
    const all = await navigator.mediaDevices.enumerateDevices();
    const seenLabels = new Set();
    return all.filter(d => {
      if (d.kind !== 'videoinput') return false;
      const kind = classifyCam(d.label);
      if (kind === 'virtual' || kind === 'desk') return false;
      const normLabel = (d.label || '').trim().toLowerCase();
      if (normLabel && seenLabels.has(normLabel)) return false;
      if (normLabel) seenLabels.add(normLabel);
      return true;
    });
  } catch (e) { return []; }
}

function stopCameraStream() {
  stopCamStressRecord();
  const had = !!currentStream;
  if (currentStream) { currentStream.getTracks().forEach(t => t.stop()); currentStream = null; }
  const videoEl = document.getElementById('camPreview');
  if (videoEl) { try { videoEl.pause(); } catch (e) {} videoEl.srcObject = null; videoEl.classList.remove('mirror'); }
  return had;
}

function isCameraPanelOpen() {
  const p = document.getElementById('panel-camera');
  return !!(p && p.classList.contains('active'));
}

function showCamStatus(msg, isWarn) {
  const el = document.getElementById('cameraStatus');
  if (!el) return;
  el.textContent = msg;
  el.classList.toggle('cam-warn', !!isWarn);
}

function renderCameraButtons(activeId) {
  const bar = document.getElementById('camModeBar');
  if (!bar) return;
  bar.innerHTML = '';

  if (!camList.length) {
    const empty = document.createElement('div');
    empty.className = 'cam-empty';
    empty.textContent = tr('camLoading');
    bar.appendChild(empty);
    return;
  }

  const items = camList
    .map((d, i) => ({ d, i, kind: classifyCam(d.label) }))
    .sort((a, b) => (CAM_KIND_INFO[a.kind].order - CAM_KIND_INFO[b.kind].order) || (a.i - b.i));

  items.forEach(({ d, i, kind }) => {
    const info = CAM_KIND_INFO[kind];
    const isTested = !!(d.deviceId && camTestedIds.has(d.deviceId));
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cam-mode-btn' + (d.deviceId && d.deviceId === activeId ? ' active' : '') + (isTested ? ' tested' : '');
    btn.dataset.id = d.deviceId;

    const title = document.createElement('span');
    title.textContent = `${info.icon} ${kind === 'unknown' ? tr('camKindUnknown') + ' ' + (i + 1) : tr(info.nameKey)}`;
    const sub = document.createElement('span');
    sub.className = 'cam-sub';
    sub.textContent = d.label || '';

    btn.appendChild(title);
    btn.appendChild(sub);

    if (isTested) {
      const tag = document.createElement('span');
      tag.className = 'cam-checked-tag';
      tag.textContent = tr('camTestedTag');
      btn.appendChild(tag);
    }

    btn.onclick = () => selectCamera(d.deviceId);
    bar.appendChild(btn);
  });
}

async function openSelectedCamera() {
  const myId = ++camReqId;
  const wantId = camSelectedId;
  const videoEl = document.getElementById('camPreview');
  const say = (msg, warn) => { if (myId === camReqId) showCamStatus(msg, warn); };
  const stale = () => myId !== camReqId || !isCameraPanelOpen();

  const hadStream = stopCameraStream();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    say(currentLang === 'en' ? 'Camera API not supported (HTTPS required).' : 'Trình duyệt không hỗ trợ truy cập Camera (cần mở qua HTTPS).', true);
    return;
  }

  const wantDev = wantId ? camList.find(d => d.deviceId === wantId) : null;
  const wantName = wantDev ? (wantDev.label || 'camera') : (currentLang === 'en' ? 'rear camera' : 'camera sau mặc định');
  say((currentLang === 'en' ? 'Opening ' : 'Đang mở ') + `${wantName}...`);

  if (hadStream) await camSleep(300);
  if (stale()) return;

  let stream = null;
  let lastErr = null;
  for (let attempt = 0; attempt < 2 && !stream; attempt++) {
    if (attempt > 0) { await camSleep(400); if (stale()) return; }
    try {
      const video = { width: { ideal: 1280 }, height: { ideal: 720 } };
      if (wantId) video.deviceId = { exact: wantId };
      else video.facingMode = { ideal: 'environment' };
      stream = await navigator.mediaDevices.getUserMedia({ video, audio: false });
    } catch (e) {
      lastErr = e;
      if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) break;
    }
  }

  if (stale()) { if (stream) stream.getTracks().forEach(t => t.stop()); return; }
  if (!stream) {
    const en = lastErr && lastErr.name;
    say((currentLang === 'en' ? `Failed to open ${wantName}` : `Không mở được ${wantName}`) + (en ? ` (${en})` : ''), true);
    renderCameraButtons(null);
    return;
  }

  currentStream = stream;
  videoEl.srcObject = stream;
  try { await videoEl.play(); } catch (e) {}
  if (stale()) return;

  const list = await readCameraList();
  if (stale()) return;
  if (list.length) camList = list;

  const track = stream.getVideoTracks()[0];
  const trackLabel = track ? (track.label || '') : '';
  const settings = (track && track.getSettings) ? track.getSettings() : {};
  const activeId = settings.deviceId || wantId || null;

  videoEl.classList.toggle('mirror', classifyCam(trackLabel) === 'front' || settings.facingMode === 'user');
  if (activeId) camTestedIds.add(activeId);
  renderCameraButtons(activeId);

  const infoEl = document.getElementById('cameraList');
  if (infoEl) {
    infoEl.textContent = camList.length
      ? (currentLang === 'en' ? `Tested ${camTestedIds.size}/${camList.length} cameras · Tap preview for fullscreen.` : `Đã test ${camTestedIds.size}/${camList.length} camera · Chạm vào khung hình để phóng to toàn màn hình.`)
      : '';
  }

  say((currentLang === 'en' ? 'Showing: ' : 'Đang hiển thị: ') + (trackLabel || 'camera'));
}

function selectCamera(deviceId) {
  camSelectedId = deviceId || null;
  openSelectedCamera();
}

// --- 5. Loa ---
let activeAudioEl = null;
let activeBlobUrl = null;

function buildStereoWavUrl(freq, targetSpeaker) {
  const sampleRate = 44100;
  const durationSec = 1.4;
  const numSamples = Math.floor(sampleRate * durationSec);
  const dataSize = numSamples * 4;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => { for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i)); };

  writeStr(0, 'RIFF'); view.setUint32(4, 36 + dataSize, true); writeStr(8, 'WAVE');
  writeStr(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 2, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 4, true); view.setUint16(32, 4, true); view.setUint16(34, 16, true);
  writeStr(36, 'data'); view.setUint32(40, dataSize, true);

  const amp = freq >= 3000 ? 0.45 : 0.85;
  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const inBeep1 = (t >= 0.02 && t <= 0.26);
    const inBeep2 = (t >= 0.40 && t <= 0.64);
    const inBeep = inBeep1 || inBeep2;
    const edge = Math.min((t - (inBeep1 ? 0.02 : 0.40)) / 0.008, ((inBeep1 ? 0.26 : 0.64) - t) / 0.008);
    const envelope = inBeep ? Math.max(0, Math.min(1, edge)) : 0;
    const pcmVal = Math.max(-32767, Math.min(32767, Math.round(Math.sin(2 * Math.PI * freq * t) * amp * envelope * 32767)));
    view.setInt16(offset, (targetSpeaker === 'right' || targetSpeaker === 'both') ? pcmVal : 0, true);
    view.setInt16(offset + 2, (targetSpeaker === 'left' || targetSpeaker === 'both') ? pcmVal : 0, true);
    offset += 4;
  }
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function playWavStereo(freq, targetSpeaker, btnEl) {
  stopTone();
  document.querySelectorAll('.spk-btn').forEach(b => b.classList.remove('playing'));
  if (btnEl) btnEl.classList.add('playing');
  activeBlobUrl = buildStereoWavUrl(freq, targetSpeaker);
  activeAudioEl = new Audio(activeBlobUrl);
  activeAudioEl.loop = true;
  activeAudioEl.playsInline = true;
  const status = document.getElementById('speakerStatus');
  if (status) status.textContent = tr('spkPlayingMsg');
  activeAudioEl.play().catch((err) => { if (status) status.textContent = `${err.message || err}`; stopTone(); });
}

function buildLongToneUrl(freq = 165, durationSec = 60) {
  const sampleRate = 44100;
  const numSamples = Math.floor(sampleRate * durationSec);
  const dataSize = numSamples * 4;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  const writeStr = (offset, str) => { for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i)); };

  writeStr(0, 'RIFF'); view.setUint32(4, 36 + dataSize, true); writeStr(8, 'WAVE');
  writeStr(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 2, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 4, true); view.setUint16(32, 4, true); view.setUint16(34, 16, true);
  writeStr(36, 'data'); view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate;
    const fade = Math.min(1, t / 0.08, (durationSec - t) / 0.08);
    const sample = Math.round(Math.sin(2 * Math.PI * freq * t) * 0.9 * Math.max(0, fade) * 32767);
    view.setInt16(offset, sample, true);
    view.setInt16(offset + 2, sample, true);
    offset += 4;
  }
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function playLongSpeakerTone(btnEl) {
  stopTone();
  document.querySelectorAll('.spk-btn').forEach(b => b.classList.remove('playing'));
  if (btnEl) btnEl.classList.add('playing');
  activeBlobUrl = buildLongToneUrl();
  const audio = new Audio(activeBlobUrl);
  activeAudioEl = audio;
  audio.playsInline = true;
  const status = document.getElementById('speakerStatus');
  if (status) status.textContent = tr('spkPlayingLongMsg');
  audio.onended = () => { if (activeAudioEl === audio) stopTone(); };
  audio.play().catch((err) => { if (status) status.textContent = `${err.message || err}`; if (activeAudioEl === audio) stopTone(); });
}

function stopTone() {
  document.querySelectorAll('.spk-btn').forEach(b => b.classList.remove('playing'));
  if (activeAudioEl) { try { activeAudioEl.pause(); activeAudioEl.src = ''; } catch (e) {} activeAudioEl = null; }
  if (activeBlobUrl) { try { URL.revokeObjectURL(activeBlobUrl); } catch (e) {} activeBlobUrl = null; }
}

// --- 6. Cảm biến xoay ---
function handleOrientation(e) {
  const alpha = e.alpha ? Math.round(e.alpha) : 0;
  const beta = e.beta ? Math.round(e.beta) : 0;
  const gamma = e.gamma ? Math.round(e.gamma) : 0;

  document.getElementById('valAlpha').textContent = `${alpha}°`;
  document.getElementById('valBeta').textContent = `${beta}°`;
  document.getElementById('valGamma').textContent = `${gamma}°`;

  const maxOffset = 68;
  const x = Math.max(-maxOffset, Math.min(maxOffset, gamma * 1.5));
  const y = Math.max(-maxOffset, Math.min(maxOffset, beta * 1.5));
  document.getElementById('gyroBubble').style.transform = `translate(${x}px, ${y}px)`;
}

async function startGyroTest() {
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const state = await DeviceOrientationEvent.requestPermission();
      if (state !== 'granted') {
        alert(currentLang === 'en' ? 'Please allow motion sensor permission.' : 'Bạn cần chọn "Cho phép" để test cảm biến xoay trên iPhone.');
        return;
      }
    } catch (err) {
      alert(err.message);
      return;
    }
  }
  window.addEventListener('deviceorientation', handleOrientation);
  document.getElementById('btnGyroPerm').textContent = tr('btnGyroReading');
}

// --- 9. GIỮ MÀN HÌNH LUÔN SÁNG ---
let wakeLockSentinel = null;
let fallbackKeepAwakeVideo = null;

function startFallbackKeepAwakeVideo() {
  if (fallbackKeepAwakeVideo) {
    if (fallbackKeepAwakeVideo.paused) fallbackKeepAwakeVideo.play().catch(() => {});
    return;
  }
  const v = document.createElement('video');
  v.muted = true;
  v.loop = true;
  v.playsInline = true;
  v.setAttribute('playsinline', '');
  v.setAttribute('webkit-playsinline', '');
  v.style.position = 'fixed';
  v.style.width = '1px';
  v.style.height = '1px';
  v.style.opacity = '0.001';
  v.style.pointerEvents = 'none';
  v.style.bottom = '0';
  v.style.left = '0';
  v.src = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAAIZnJlZQAAAu1tZGF0AAACrgYF//+q3EXpvebZSLeWLNgg2SPu73gyNjQgLSBjb3JlIDE0OCByMjc5NSBkY2U2YzE5IC0gSC4yNjQvTVBFRy00IEFWQyBlbmNvZGVyIC0gQ29weWxlZnQgMjAwMy0yMDE3IC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MSByZWY9MyBkZWJsb2NrPTE6MDowIGFuYWx5c2VzPTB4MzoweDExMyBtZT1oZXggc3VibWU9NyBwc3k9MSBw c3lfcmQ9MS4wMDowLjAwIG1peGVkX3JlZj0xIG1lX3JhbmdlPTE2IGNocm9tYV9tZT0xIHRyZWxsaXM9MSA4eDhkY3Q9MSBjcW09MCBkZWFkem9uZT0yMSwxMSBmYXN0X3BzbnI9MSBwc3lfYWRyPTAuMDAgaW50ZXJsYWNlZD0wIGNvbmxheWVyX3RyYWNrcz0wIGJhaXJhZ2U9MCBiX3B5cmFtaWQ9MiBiX2FkYXB0PTEgYl9iaWFzPTAgZHJpZnQ9MSBmb3JjZV9jZnI9MCBvcGVuX2dvcD0wIGJsdXVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTMgYmZyYW1lcz0yIHdlaWdodHBmPTEgd2VpZ2h0Yj0wIGtleWludD0yNTAga2V5aW50X21pbj0yNSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTQwIHJjPWNyZiBjcmY9MjMuMCBxY29tcD0wLjYwIGlwdmRwPTIgdHB2cGR3PTAuMCBhcV9tb2RlPTEgYXFfc3RyZW5ndGg9MS4wMCBwc3lfYXE9MS4wMCBhcV9waXRjaD0xLjAwIGxvY2tfdnR2PTAgZGVhZHpvbmVfaT0xMSBkZWFkem9uZV9wPTIxIHJlbG9hZD0wIGxvY2tfYmZyYW1lcz0wIGh1bWFuX2NvbXM9MSBwdmM9MC4wMCBhcV92YXJpYW5jZT0wIHRocmVhZHM9NiBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNpbWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY9ycmVjdGlvbj0wIGN2Yz0wIHN2Yz0wIGdtdj0wIHNldHVwX2F1PTAgbmFubz0wIHRjcD0gMCBleHRyYWRhdGE9MCBwc3RfYWN0PTAgc3Vkcj0wIG1iYz0wIG1iY19sb2dzPTAgZGlzdG9ydGlvbl8wPTAgbWF4Y2ZyZz0wLjAwIGRlY2xvZ2dpbmc9MCBsb2dpeT0wIG1heGdwbz0xIG1pbmdwbz0zYS1zaGFyZT0wLjUw';
  document.body.appendChild(v);
  v.play().catch(() => {});
  fallbackKeepAwakeVideo = v;
}

async function requestWakeLock() {
  startFallbackKeepAwakeVideo();
  if ('wakeLock' in navigator && typeof navigator.wakeLock.request === 'function') {
    try {
      if (!wakeLockSentinel) {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => { wakeLockSentinel = null; });
      }
    } catch (err) {}
  }
}

requestWakeLock();
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    requestWakeLock();
    if (isMicPanelOpen() && !isMicRecording) {
      if (micPlaybackAudio && !micPlaybackAudio.paused) stopMicPlayback();
      ensureMicInputReady(false);
    }
  } else {
    stopMicPlayback();
    stopTone();
    stopAllSocTests();
    stopNetworkTest();
  }
});
['touchstart', 'pointerdown', 'keydown', 'click'].forEach(evt => {
  document.addEventListener(evt, () => { requestWakeLock(); }, { passive: true });
});

// Khởi tạo ngôn ngữ đã lưu khi tải trang
try {
  const savedLang = localStorage.getItem('diag_lang');
  applyLang(savedLang === 'en' ? 'en' : 'vi');
} catch (e) {
  applyLang('vi');
}
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}