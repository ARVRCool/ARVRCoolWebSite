// 使用 Node.js 和 Canvas 创建证书图片的脚本
// 需要安装: npm install canvas

const { createCanvas, loadImage, registerFont } = require('canvas');
const fs = require('fs');
const path = require('path');

// 确保目录存在
const certDir = path.join(__dirname, 'images', 'certificates');
if (!fs.existsSync(certDir)) {
    fs.mkdirSync(certDir, { recursive: true });
}

const certificates = [
    { name: '张三', number: 'ARVR2024001', course: 'AR/VR开发基础课程', date: '2024年3月15日', score: '95分' },
    { name: '李四', number: 'ARVR2024002', course: 'Unity VR开发进阶', date: '2024年4月20日', score: '88分' },
    { name: '王五', number: 'ARVR2024003', course: 'AR应用开发实战', date: '2024年5月10日', score: '92分' },
    { name: '赵六', number: 'ARVR2024004', course: 'VR游戏开发专业课程', date: '2024年6月5日', score: '96分' },
    { name: '测试', number: 'ARVR2024999', course: 'AR/VR开发基础课程', date: '2024年12月1日', score: '98分' }
];

function createCertificate(cert) {
    const width = 1200;
    const height = 900;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // 背景渐变
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#667eea');
    gradient.addColorStop(1, '#764ba2');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 边框
    ctx.strokeStyle = '#4a5568';
    ctx.lineWidth = 20;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // 标题
    ctx.fillStyle = 'white';
    ctx.font = 'bold 72px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('结业证书', width / 2, 120);
    
    ctx.font = '36px Arial';
    ctx.fillText('Certificate of Completion', width / 2, 170);

    // 分隔线
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(200, 220);
    ctx.lineTo(width - 200, 220);
    ctx.stroke();

    // 正文
    ctx.font = '48px Arial';
    ctx.fillText('兹证明', width / 2, 320);

    // 学员姓名
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 64px Arial';
    ctx.fillText(cert.name, width / 2, 420);

    // 课程信息
    ctx.fillStyle = 'white';
    ctx.font = '36px Arial';
    const lines = [
        `已完成 ${cert.course} 的学习`,
        `证书编号：${cert.number}`,
        `成绩：${cert.score}`,
        `结业日期：${cert.date}`
    ];
    
    let y = 520;
    lines.forEach(line => {
        ctx.fillText(line, width / 2, y);
        y += 60;
    });

    // 印章
    ctx.font = '80px Arial';
    ctx.fillText('🏆', width / 2, 750);

    // 底部信息
    ctx.font = '28px Arial';
    ctx.fillText('ARVRCool 编程训练营', 200, height - 80);
    ctx.fillText(cert.date, width - 200, height - 80);

    // 保存图片
    const buffer = canvas.toBuffer('image/jpeg', { quality: 0.9 });
    const filename = path.join(certDir, `${cert.number}.jpg`);
    fs.writeFileSync(filename, buffer);
    console.log(`已创建: ${filename}`);
}

// 创建所有证书
certificates.forEach(createCertificate);
console.log('所有证书图片已生成完成！');

