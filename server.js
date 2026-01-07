import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import compression from 'compression'; 

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
// 👇 修改这里：将 3000 改为 1874
const PORT = 1874;

// 1. 开启 Gzip 压缩
app.use(compression());

// 2. 静态资源托管
app.use(express.static(path.join(__dirname, 'dist'), {
    maxAge: '1d', 
}));

// 3. SPA 路由支持
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`========================================================`);
    console.log(`   法律工具箱 - 服务器已启动`);
    console.log(`   访问地址: http://localhost:${PORT}`);
    console.log(`   访问地址: http://127.0.0.1:${PORT} (推荐)`);
    console.log(`========================================================`);
});