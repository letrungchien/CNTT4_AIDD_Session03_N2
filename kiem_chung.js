// Danh sách lệnh kiểm chứng cho việc "Việc chưa giao", viết từ yêu cầu (yeu_cau.md) trước khi xem bản agent.
// Mỗi phần tử: { command, expect, reject }
//   command: lệnh chạy trong thư mục repo, bắt đầu bằng npm test, node src/app.js, git status hoặc git diff
//   expect:  chuỗi phải có trong kết quả lệnh (tùy chọn)
//   reject:  chuỗi không được có trong kết quả lệnh (tùy chọn)
// Mỗi phần tử có ít nhất một trong hai khóa expect, reject. Tối đa 8 phần tử.
const checks = [
  { command: 'npm test', expect: '# fail 0' },
  { command: 'npm test', expect: '# tests 4' },
  { command: 'node src/app.js 2026-12-11', expect: 'Việc chưa giao:\n- Cập nhật thư viện · 10/12' },
  { command: 'node src/app.js 2026-12-11', expect: 'Báo cáo tuần đến 11/12/2026\nTổng số việc: 7\nĐã xong: 1\nQuá hạn: 4' },
  {
    command: 'node src/app.js 2026-12-11',
    expect: 'Việc trễ theo người:\n- Nam: 2\n- An: 1\n- Bình: 0\n- Hà: 0\n- Chưa giao: 1\nSắp đến hạn (thứ Bảy – thứ Hai):\n- Chuẩn bị demo · Bình · 14/12',
  },
  {
    command: 'node src/app.js 2026-12-11 Nam',
    expect: 'Báo cáo tuần của Nam đến 11/12/2026\nQuá hạn: 2\n- Gửi báo cáo tuần · Nam · 09/12\n- Sửa lỗi đăng nhập · Nam · 10/12',
    reject: 'Việc chưa giao:',
  },
  { command: 'git status --short', expect: 'src/report.js', reject: 'test/' },
  { command: 'git diff --name-only', expect: 'src/report.js', reject: 'test/' },
];
module.exports = { checks };
