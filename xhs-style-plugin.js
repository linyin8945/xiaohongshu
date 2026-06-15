// 小红书风格插件 - 独立社交App
(function() {
    if (!window.RochePlugin || typeof window.RochePlugin.register !== 'function') {
        console.error('RochePlugin API 未找到');
        return;
    }

    window.RochePlugin.register({
        id: "roche-xhs-style",
        name: "小红书风格",
        version: "1.0.0",
        apps: [
            {
                id: "roche-xhs-app",
                name: "小红书",
                icon: "extension",
                iconImage: "",
                async mount(container, roche) {
                    const styleId = 'roche-xhs-style-css';
                    if (!document.getElementById(styleId)) {
                        const style = document.createElement('style');
                        style.id = styleId;
                        style.textContent = `
                            .roche-plugin-xhs-app {
                                max-width: 600px;
                                margin: 0 auto;
                                background: #f5f5f5;
                                min-height: 100%;
                                font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
                                position: relative;
                                padding-bottom: 70px;
                            }
                            .xhs-header {
                                background: white;
                                padding: 12px 16px;
                                position: sticky;
                                top: 0;
                                z-index: 10;
                                border-bottom: 1px solid #f0f0f0;
                                font-weight: bold;
                                font-size: 20px;
                                color: #ff5a5f;
                                display: flex;
                                align-items: center;
                                gap: 12px;
                            }
                            .xhs-header .back-btn {
                                background: none;
                                border: none;
                                font-size: 24px;
                                cursor: pointer;
                                padding: 0;
                                width: 32px;
                                height: 32px;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                border-radius: 50%;
                            }
                            .xhs-header .back-btn:hover {
                                background: #f5f5f5;
                            }
                            .xhs-feed {
                                padding: 12px;
                                display: flex;
                                flex-direction: column;
                                gap: 12px;
                            }
                            .xhs-card {
                                background: white;
                                border-radius: 16px;
                                overflow: hidden;
                                box-shadow: 0 2px 8px rgba(0,0,0,0.04);
                                transition: transform 0.2s;
                                cursor: pointer;
                            }
                            .xhs-card:active {
                                transform: scale(0.98);
                            }
                            .xhs-card-image {
                                width: 100%;
                                max-height: 300px;
                                object-fit: cover;
                                background: #f0f0f0;
                            }
                            .xhs-card-content {
                                padding: 12px;
                            }
                            .xhs-author {
                                display: flex;
                                align-items: center;
                                gap: 10px;
                                margin-bottom: 8px;
                            }
                            .xhs-author-avatar {
                                width: 32px;
                                height: 32px;
                                border-radius: 50%;
                                background: #ddd;
                                object-fit: cover;
                            }
                            .xhs-author-name {
                                font-weight: 600;
                                font-size: 14px;
                            }
                            .xhs-text {
                                font-size: 14px;
                                line-height: 1.4;
                                margin: 8px 0;
                                color: #222;
                                word-break: break-word;
                            }
                            .xhs-stats {
                                display: flex;
                                gap: 20px;
                                margin-top: 10px;
                                color: #666;
                                font-size: 13px;
                            }
                            .xhs-stats span {
                                display: inline-flex;
                                align-items: center;
                                gap: 5px;
                                cursor: pointer;
                            }
                            .xhs-stats .liked {
                                color: #ff5a5f;
                                font-weight: 500;
                            }
                            .xhs-fab {
                                position: fixed;
                                bottom: 80px;
                                right: 20px;
                                width: 56px;
                                height: 56px;
                                background: #ff5a5f;
                                border-radius: 50%;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                color: white;
                                font-size: 28px;
                                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                                cursor: pointer;
                                transition: transform 0.2s;
                                z-index: 20;
                            }
                            .xhs-fab:active {
                                transform: scale(0.95);
                            }
                            .xhs-overlay {
                                position: fixed;
                                top: 0;
                                left: 0;
                                right: 0;
                                bottom: 0;
                                background: rgba(0,0,0,0.6);
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                z-index: 100;
                                backdrop-filter: blur(4px);
                            }
                            .xhs-modal {
                                background: white;
                                width: 90%;
                                max-width: 500px;
                                border-radius: 24px;
                                padding: 20px;
                                max-height: 80vh;
                                overflow-y: auto;
                            }
                            .xhs-modal h3 {
                                margin-top: 0;
                                margin-bottom: 16px;
                            }
                            .xhs-modal textarea {
                                width: 100%;
                                border: 1px solid #ddd;
                                border-radius: 12px;
                                padding: 12px;
                                font-size: 14px;
                                resize: vertical;
                                box-sizing: border-box;
                            }
                            .xhs-modal input[type="file"] {
                                margin: 12px 0;
                            }
                            .xhs-modal .image-preview {
                                max-width: 100%;
                                max-height: 200px;
                                margin: 12px 0;
                                border-radius: 12px;
                            }
                            .xhs-modal button {
                                background: #ff5a5f;
                                border: none;
                                padding: 10px 16px;
                                border-radius: 30px;
                                color: white;
                                font-weight: bold;
                                cursor: pointer;
                                margin-right: 10px;
                            }
                            .xhs-modal button.secondary {
                                background: #ccc;
                            }
                            .xhs-comment-item {
                                padding: 12px 0;
                                border-bottom: 1px solid #eee;
                                display: flex;
                                gap: 10px;
                            }
                            .xhs-comment-avatar {
                                width: 32px;
                                height: 32px;
                                border-radius: 50%;
                                background: #eee;
                            }
                            .xhs-comment-content {
                                flex: 1;
                            }
                            .xhs-comment-name {
                                font-weight: 600;
                                font-size: 13px;
                            }
                            .xhs-comment-text {
                                font-size: 13px;
                                margin-top: 4px;
                            }
                            .xhs-empty {
                                text-align: center;
                                padding: 40px;
                                color: #999;
                            }
                        `;
                        document.head.appendChild(style);
                    }

                    const appDiv = document.createElement('div');
                    appDiv.className = 'roche-plugin-xhs-app';
                    container.appendChild(appDiv);

                    let currentView = 'feed';
                    let currentPostId = null;
                    let posts = [];
                    let currentUser = null;

                    async function fetchCurrentUser() {
                        try {
                            const persona = await roche.persona.getActiveUserPersona();
                            if (persona && persona.id) {
                                return {
                                    id: persona.id,
                                    name: persona.name || persona.handle || '用户',
                                    avatar: persona.avatar || '',
                                    handle: persona.handle
                                };
                            }
                        } catch(e) {
                            console.warn('获取用户信息失败', e);
                        }
                        return {
                            id: 'guest_' + Date.now(),
                            name: '游客',
                            avatar: ''
                        };
                    }

                    async function loadPosts() {
                        const stored = await roche.storage.get('posts');
                        if (stored && Array.isArray(stored)) {
                            posts = stored;
                        } else {
                            posts = [
                                {
                                    id: '1',
                                    text: '今天天气真好！☀️ 分享一组随手拍～',
                                    imageBase64: '',
                                    author: { id: 'demo1', name: '旅行小猫', avatar: '' },
                                    likes: [],
                                    comments: [
                                        { id: 'c1', text: '好美！', author: { id: 'demo2', name: '小星星', avatar: '' }, timestamp: Date.now() - 3600000 }
                                    ],
                                    timestamp: Date.now() - 86400000
                                },
                                {
                                    id: '2',
                                    text: '新做的蛋糕🎂 第一次尝试就成功啦！',
                                    imageBase64: '',
                                    author: { id: 'demo2', name: '烘焙达人', avatar: '' },
                                    likes: [],
                                    comments: [],
                                    timestamp: Date.now() - 172800000
                                }
                            ];
                            await savePosts();
                        }
                    }

                    async function savePosts() {
                        await roche.storage.set('posts', posts);
                    }

                    function render() {
                        if (!appDiv) return;
                        if (currentView === 'feed') {
                            renderFeed();
                        } else if (currentView === 'detail' && currentPostId) {
                            renderDetail();
                        }
                    }

                    function renderFeed() {
                        if (posts.length === 0) {
                            appDiv.innerHTML = `
                                <div class="xhs-header">
                                    <div style="flex:1">小红书风格</div>
                                </div>
                                <div class="xhs-empty">
                                    📭 还没有帖子，点击右下角＋发布第一篇～
                                </div>
                                <div class="xhs-fab">+</div>
                            `;
                            return;
                        }
                        const feedHtml = `
                            <div class="xhs-header">
                                <div style="flex:1">小红书风格</div>
                            </div>
                            <div class="xhs-feed">
                                ${posts.slice().reverse().map(post => `
                                    <div class="xhs-card" data-post-id="${post.id}">
                                        ${post.imageBase64 ? `<img class="xhs-card-image" src="${post.imageBase64}" loading="lazy">` : ''}
                                        <div class="xhs-card-content">
                                            <div class="xhs-author">
                                                ${post.author.avatar ? `<img class="xhs-author-avatar" src="${post.author.avatar}">` : `<div class="xhs-author-avatar" style="background:#ff5a5f20; display:flex; align-items:center; justify-content:center;">📷</div>`}
                                                <span class="xhs-author-name">${escapeHtml(post.author.name)}</span>
                                            </div>
                                            <div class="xhs-text">${escapeHtml(post.text)}</div>
                                            <div class="xhs-stats">
                                                <span class="like-btn" data-post-id="${post.id}">
                                                    ${post.likes && post.likes.includes(currentUser?.id) ? '❤️' : '🤍'} ${post.likes?.length || 0}
                                                </span>
                                                <span>💬 ${post.comments?.length || 0}</span>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                            <div class="xhs-fab">+</div>
                        `;
                        appDiv.innerHTML = feedHtml;
                    }

                    function renderDetail() {
                        const post = posts.find(p => p.id === currentPostId);
                        if (!post) {
                            renderFeed();
                            return;
                        }
                        const commentsHtml = (post.comments || []).slice().reverse().map(c => `
                            <div class="xhs-comment-item">
                                ${c.author.avatar ? `<img class="xhs-comment-avatar" src="${c.author.avatar}">` : `<div class="xhs-comment-avatar" style="background:#eee; display:flex; align-items:center; justify-content:center;">👤</div>`}
                                <div class="xhs-comment-content">
                                    <div class="xhs-comment-name">${escapeHtml(c.author.name)}</div>
                                    <div class="xhs-comment-text">${escapeHtml(c.text)}</div>
                                </div>
                            </div>
                        `).join('');
                        const detailHtml = `
                            <div class="xhs-header">
                                <button class="back-btn">←</button>
                                <div style="flex:1">笔记详情</div>
                            </div>
                            <div class="xhs-feed" style="padding-top:0">
                                <div class="xhs-card" style="cursor:default">
                                    ${post.imageBase64 ? `<img class="xhs-card-image" src="${post.imageBase64}">` : ''}
                                    <div class="xhs-card-content">
                                        <div class="xhs-author">
                                            ${post.author.avatar ? `<img class="xhs-author-avatar" src="${post.author.avatar}">` : `<div class="xhs-author-avatar" style="background:#ff5a5f20;">📷</div>`}
                                            <span class="xhs-author-name">${escapeHtml(post.author.name)}</span>
                                        </div>
                                        <div class="xhs-text">${escapeHtml(post.text)}</div>
                                        <div class="xhs-stats">
                                            <span class="detail-like-btn" data-post-id="${post.id}">
                                                ${post.likes && post.likes.includes(currentUser?.id) ? '❤️' : '🤍'} ${post.likes?.length || 0}
                                            </span>
                                            <span>💬 ${post.comments?.length || 0}</span>
                                        </div>
                                    </div>
                                </div>
                                <div style="background:white; border-radius:16px; padding:16px; margin-top:8px;">
                                    <div style="font-weight:600; margin-bottom:12px;">评论 ${post.comments?.length || 0}</div>
                                    <div id="comments-list">${commentsHtml || '<div class="xhs-empty" style="padding:20px">暂无评论，抢沙发～</div>'}</div>
                                    <div style="display:flex; gap:8px; margin-top:16px;">
                                        <input type="text" id="new-comment-input" placeholder="写评论..." style="flex:1; border:1px solid #ddd; border-radius:30px; padding:10px 16px;">
                                        <button id="submit-comment" style="background:#ff5a5f; border:none; border-radius:30px; padding:0 16px; color:white; font-weight:bold;">发送</button>
                                    </div>
                                </div>
                            </div>
                        `;
                        appDiv.innerHTML = detailHtml;
                        const submitBtn = appDiv.querySelector('#submit-comment');
                        const inputEl = appDiv.querySelector('#new-comment-input');
                        if (submitBtn && inputEl) {
                            const handler = async () => {
                                const text = inputEl.value.trim();
                                if (!text) {
                                    roche.ui.toast('评论不能为空');
                                    return;
                                }
                                const comment = {
                                    id: Date.now() + '-' + Math.random(),
                                    text: text,
                                    author: currentUser ? { id: currentUser.id, name: currentUser.name, avatar: currentUser.avatar } : { id: 'guest', name: '游客', avatar: '' },
                                    timestamp: Date.now()
                                };
                                const postIdx = posts.findIndex(p => p.id === currentPostId);
                                if (postIdx !== -1) {
                                    if (!posts[postIdx].comments) posts[postIdx].comments = [];
                                    posts[postIdx].comments.push(comment);
                                    await savePosts();
                                    inputEl.value = '';
                                    renderDetail();
                                    roche.ui.toast('评论成功');
                                }
                            };
                            submitBtn.onclick = handler;
                            inputEl.onkeypress = (e) => { if (e.key === 'Enter') handler(); };
                        }
                        const backBtn = appDiv.querySelector('.back-btn');
                        if (backBtn) {
                            backBtn.onclick = () => {
                                currentView = 'feed';
                                currentPostId = null;
                                render();
                            };
                        }
                        const likeBtn = appDiv.querySelector('.detail-like-btn');
                        if (likeBtn) {
                            likeBtn.onclick = async (e) => {
                                e.stopPropagation();
                                await toggleLike(currentPostId);
                                renderDetail();
                            };
                        }
                    }

                    async function toggleLike(postId) {
                        if (!currentUser) currentUser = await fetchCurrentUser();
                        const post = posts.find(p => p.id === postId);
                        if (!post) return;
                        if (!post.likes) post.likes = [];
                        const userId = currentUser.id;
                        const idx = post.likes.indexOf(userId);
                        if (idx === -1) {
                            post.likes.push(userId);
                            roche.ui.toast('点赞成功');
                        } else {
                            post.likes.splice(idx, 1);
                            roche.ui.toast('取消点赞');
                        }
                        await savePosts();
                        if (currentView === 'feed') renderFeed();
                    }

                    function showPublishModal() {
                        const overlay = document.createElement('div');
                        overlay.className = 'xhs-overlay';
                        overlay.innerHTML = `
                            <div class="xhs-modal">
                                <h3>发布新笔记</h3>
                                <textarea id="post-text" rows="4" placeholder="分享你的想法..."></textarea>
                                <input type="file" id="post-image" accept="image/jpeg,image/png,image/webp">
                                <div id="image-preview-container"></div>
                                <div style="margin-top:16px;">
                                    <button id="publish-confirm">发布</button>
                                    <button id="publish-cancel" class="secondary">取消</button>
                                </div>
                            </div>
                        `;
                        document.body.appendChild(overlay);
                        const textarea = overlay.querySelector('#post-text');
                        const fileInput = overlay.querySelector('#post-image');
                        const previewContainer = overlay.querySelector('#image-preview-container');
                        fileInput.addEventListener('change', (e) => {
                            const file = e.target.files[0];
                            if (file && file.type.startsWith('image/')) {
                                const reader = new FileReader();
                                reader.onload = (ev) => {
                                    const img = document.createElement('img');
                                    img.src = ev.target.result;
                                    img.className = 'image-preview';
                                    previewContainer.innerHTML = '';
                                    previewContainer.appendChild(img);
                                };
                                reader.readAsDataURL(file);
                            } else {
                                previewContainer.innerHTML = '';
                            }
                        });
                        const confirmBtn = overlay.querySelector('#publish-confirm');
                        const cancelBtn = overlay.querySelector('#publish-cancel');
                        confirmBtn.onclick = async () => {
                            const text = textarea.value.trim();
                            if (!text) {
                                roche.ui.toast('请填写文字内容');
                                return;
                            }
                            let imageBase64 = '';
                            if (fileInput.files && fileInput.files[0]) {
                                const file = fileInput.files[0];
                                const compressed = await compressImage(file, 800);
                                imageBase64 = compressed;
                            }
                            const newPost = {
                                id: Date.now() + '-' + Math.random().toString(36).substr(2, 6),
                                text: text,
                                imageBase64: imageBase64,
                                author: currentUser ? { id: currentUser.id, name: currentUser.name, avatar: currentUser.avatar } : { id: 'guest', name: '游客', avatar: '' },
                                likes: [],
                                comments: [],
                                timestamp: Date.now()
                            };
                            posts.unshift(newPost);
                            await savePosts();
                            roche.ui.toast('发布成功！');
                            overlay.remove();
                            renderFeed();
                        };
                        cancelBtn.onclick = () => overlay.remove();
                    }

                    function compressImage(file, maxSize) {
                        return new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = (e) => {
                                const img = new Image();
                                img.onload = () => {
                                    let width = img.width;
                                    let height = img.height;
                                    if (width > maxSize || height > maxSize) {
                                        if (width > height) {
                                            height = (height * maxSize) / width;
                                            width = maxSize;
                                        } else {
                                            width = (width * maxSize) / height;
                                            height = maxSize;
                                        }
                                    }
                                    const canvas = document.createElement('canvas');
                                    canvas.width = width;
                                    canvas.height = height;
                                    const ctx = canvas.getContext('2d');
                                    ctx.drawImage(img, 0, 0, width, height);
                                    resolve(canvas.toDataURL('image/jpeg', 0.8));
                                };
                                img.src = e.target.result;
                            };
                            reader.onerror = reject;
                            reader.readAsDataURL(file);
                        });
                    }

                    function escapeHtml(str) {
                        if (!str) return '';
                        return str.replace(/[&<>]/g, function(m) {
                            if (m === '&') return '&amp;';
                            if (m === '<') return '&lt;';
                            if (m === '>') return '&gt;';
                            return m;
                        });
                    }

                    function handleContainerClick(e) {
                        const target = e.target.closest('.xhs-card');
                        if (target && target.dataset && target.dataset.postId) {
                            e.preventDefault();
                            currentView = 'detail';
                            currentPostId = target.dataset.postId;
                            render();
                            return;
                        }
                        const likeTarget = e.target.closest('.like-btn');
                        if (likeTarget && likeTarget.dataset.postId) {
                            e.preventDefault();
                            toggleLike(likeTarget.dataset.postId);
                            return;
                        }
                        const fab = e.target.closest('.xhs-fab');
                        if (fab) {
                            showPublishModal();
                        }
                    }

                    appDiv.addEventListener('click', handleContainerClick);

                    currentUser = await fetchCurrentUser();
                    await loadPosts();
                    render();

                    return async function unmount() {
                        appDiv.removeEventListener('click', handleContainerClick);
                        const styleTag = document.getElementById(styleId);
                        if (styleTag) styleTag.remove();
                        const overlays = document.querySelectorAll('.xhs-overlay');
                        overlays.forEach(ov => ov.remove());
                        container.replaceChildren();
                    };
                },
                async unmount(container, roche) {
                    container.replaceChildren();
                    const styleTag = document.getElementById('roche-xhs-style-css');
                    if (styleTag) styleTag.remove();
                    const overlays = document.querySelectorAll('.xhs-overlay');
                    overlays.forEach(ov => ov.remove());
                }
            }
        ]
    });
})();
