// 示例证书数据（实际应用中应该从服务器获取）
const certificateDatabase = {
    '张三-ARVR2024001': {
        name: '张三',
        number: 'ARVR2024001',
        course: 'AR/VR开发基础课程',
        date: '2024年3月15日',
        score: '优秀 (95分)',
        image: 'images/certificates/ARVR2024001.jpg'
    },
    '李四-ARVR2024002': {
        name: '李四',
        number: 'ARVR2024002',
        course: 'Unity VR开发进阶',
        date: '2024年4月20日',
        score: '良好 (88分)',
        image: 'images/certificates/ARVR2024002.jpg'
    },
    '王五-ARVR2024003': {
        name: '王五',
        number: 'ARVR2024003',
        course: 'AR应用开发实战',
        date: '2024年5月10日',
        score: '优秀 (92分)',
        image: 'images/certificates/ARVR2024003.jpg'
    },
    '赵六-ARVR2024004': {
        name: '赵六',
        number: 'ARVR2024004',
        course: 'VR游戏开发专业课程',
        date: '2024年6月5日',
        score: '优秀 (96分)',
        image: 'images/certificates/ARVR2024004.jpg'
    },
    '测试-ARVR2024999': {
        name: '测试',
        number: 'ARVR2024999',
        course: 'AR/VR开发基础课程',
        date: '2024年12月1日',
        score: '优秀 (98分)',
        image: 'images/certificates/ARVR2024999.jpg'
    }
};

// 获取DOM元素
const form = document.getElementById('certificateForm');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const certificateResult = document.getElementById('certificateResult');

// 表单提交处理
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // 获取输入值
    const name = document.getElementById('studentName').value.trim();
    const number = document.getElementById('certificateNumber').value.trim();
    
    // 隐藏之前的结果和错误信息
    errorMessage.classList.add('hidden');
    certificateResult.classList.add('hidden');
    
    // 显示加载状态
    loading.classList.remove('hidden');
    
    // 模拟网络请求延迟
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 查询证书
    const key = `${name}-${number}`;
    const certificate = certificateDatabase[key];
    
    // 隐藏加载状态
    loading.classList.add('hidden');
    
    if (certificate) {
        // 显示证书信息
        displayCertificate(certificate);
    } else {
        // 显示错误信息
        showError('未找到匹配的证书信息，请检查姓名和证书编号是否正确。');
    }
});

// 显示证书信息
function displayCertificate(certificate) {
    document.getElementById('resultName').textContent = certificate.name;
    document.getElementById('resultNumber').textContent = certificate.number;
    document.getElementById('resultCourse').textContent = certificate.course;
    document.getElementById('resultDate').textContent = certificate.date;
    document.getElementById('resultScore').textContent = certificate.score;
    
    const img = document.getElementById('certificateImage');
    img.src = certificate.image;
    img.alt = `${certificate.name}的证书`;
    
    // 处理图片加载错误
    img.onerror = function() {
        this.src = 'images/certificates/default.jpg';
        this.alt = '证书图片加载失败';
    };
    
    certificateResult.classList.remove('hidden');
    
    // 滚动到结果区域
    certificateResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// 显示错误信息
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    
    // 滚动到错误信息
    errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

