let capture;
let pg;

function setup() {
  // 建立全螢幕畫布
  createCanvas(windowWidth, windowHeight);
  
  // 擷取攝影機影像
  capture = createCapture(VIDEO);
  // 隱藏預設產生的 HTML 影片元件，只在畫布上顯示
  capture.hide();

  // 建立一個與視訊顯示寬高相同的繪圖層 (Buffer)
  pg = createGraphics(windowWidth * 0.6, windowHeight * 0.6);
}

function draw() {
  // 設定背景顏色為 e7c6ff
  background('#e7c6ff');
  
  // 計算全螢幕寬高的 60%
  let vWidth = width * 0.6;
  let vHeight = height * 0.6;
  
  // 計算置中座標
  let x = (width - vWidth) / 2;
  let y = (height - vHeight) / 2;
  
  // 在 pg (繪圖層) 上進行像素處理與繪製
  pg.clear(); // 清除每一幀，確保背景透明

  capture.loadPixels();
  // 確保攝影機像素資料已載入
  if (capture.pixels.length > 0) {
    pg.fill(0); // 設定文字顏色為黑色
    pg.textSize(9);
    pg.textAlign(CENTER, CENTER);
    pg.noStroke();

    // 以 20x20 為一個單位遍歷 pg 畫面
    for (let py = 0; py < pg.height; py += 20) {
      for (let px = 0; px < pg.width; px += 20) {
        // 將 pg 座標映射回攝影機原始影像的座標
        let camX = floor(map(px, 0, pg.width, 0, capture.width));
        let camY = floor(map(py, 0, pg.height, 0, capture.height));
        
        // 取得該像素在 pixels 陣列中的起始索引 (RGBA)
        let i = (camX + camY * capture.width) * 4;
        let r = capture.pixels[i];
        let g = capture.pixels[i + 1];
        let b = capture.pixels[i + 2];
        
        // 計算平均亮度並顯示
        let avg = floor((r + g + b) / 3);
        pg.text(avg, px + 10, py + 10);
      }
    }
  }

  push();
  // 修正左右顛倒：將座標系移至影像預計位置的右緣，並將 X 軸翻轉
  translate(x + vWidth, y);
  scale(-1, 1);
  // 由於座標系已翻轉，影像由 (0, 0) 開始繪製即可
  image(capture, 0, 0, vWidth, vHeight);

  // 將內容層疊加在視訊畫面上方
  image(pg, 0, 0, vWidth, vHeight);
  pop();
}

// 當視窗大小改變時，自動調整畫布大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  // 同步調整繪圖層的大小以維持 60% 比例
  pg.resizeCanvas(windowWidth * 0.6, windowHeight * 0.6);
}