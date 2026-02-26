<template>
  <div class="min-h-screen bg-gradient-to-b from-sky-50 to-pink-50 flex items-center justify-center py-4 px-2">
    <div
      class="relative w-full max-w-5xl h-[90vh] bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 flex flex-col overflow-hidden"
    >
      <!-- 昵称输入层（进入前显示） -->
      <div
        v-if="!hasEntered"
        class="absolute inset-0 z-20 flex items-center justify-center bg-gradient-to-b from-sky-50/80 to-pink-50/80"
      >
        <div
          class="w-[90%] max-w-md bg-white/90 rounded-3xl shadow-xl border border-sky-100 px-6 py-8 space-y-4 fade-in-up"
        >
          <h1 class="text-2xl font-semibold text-sky-700 text-center tracking-wide">
            轻聊空间
          </h1>
          <p class="text-sm text-gray-500 text-center">
            请输入你的昵称，作为本次聊天的身份标识～
          </p>
          <div class="space-y-3">
            <label class="block text-xs text-gray-500 mb-1">昵称</label>
            <input
              v-model="nickname"
              @keyup.enter="handleEnterChat"
              type="text"
              maxlength="12"
              placeholder="例如：小夏、阿青..."
              class="w-full rounded-2xl border border-sky-100 bg-sky-50/60 px-4 py-2.5 text-sm
                     focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300
                     transition-all duration-200 shadow-sm"
            />
            <button
              :disabled="!nickname || !nickname.trim()"
              @click="handleEnterChat"
              class="w-full mt-2 rounded-2xl py-2.5 text-sm font-medium tracking-wide
                     bg-gradient-to-r from-sky-300 to-pink-300 text-sky-900
                     shadow-md shadow-sky-100
                     disabled:opacity-60 disabled:cursor-not-allowed
                     hover:from-sky-400 hover:to-pink-400
                     active:scale-[0.98]
                     transition-all duration-200"
            >
              进入聊天
            </button>
          </div>
        </div>
      </div>

      <!-- 顶部：标题 + 在线人数 -->
      <header
        class="flex items-center justify-between px-5 py-4 border-b border-sky-100 bg-gradient-to-r from-sky-50 to-pink-50"
      >
        <div class="flex items-center space-x-2">
          <div class="w-8 h-8 rounded-2xl bg-gradient-to-br from-sky-300 to-pink-300 flex items-center justify-center text-white text-lg">
            💬
          </div>
          <div>
            <h1 class="text-lg md:text-xl font-semibold text-sky-800 tracking-wide">
              轻聊空间
            </h1>
            <p class="text-xs text-gray-500 hidden sm:block">
              和在线的小伙伴轻松聊几句～
            </p>
          </div>
        </div>
        <div class="flex items-center space-x-3">
          <div class="hidden sm:flex items-center text-xs text-gray-500">
            <span class="inline-flex w-2 h-2 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
            <span>当前在线：{{ onlineUsers.length }} 人</span>
          </div>
          <div class="flex items-center text-xs sm:text-sm text-sky-700 bg-white/60 rounded-full px-3 py-1 shadow-sm">
            <span class="inline-flex w-2 h-2 rounded-full bg-emerald-400 mr-1.5 sm:hidden"></span>
            <span v-if="hasEntered">你是：{{ currentUserName }}</span>
            <span v-else class="text-gray-500">未设置昵称</span>
          </div>
        </div>
      </header>

      <!-- 中间布局：在线用户 + 聊天区 -->
      <main class="flex-1 flex flex-col md:flex-row gap-3 px-3 pb-3 pt-3 overflow-hidden">
        <!-- 在线用户列表 -->
        <aside
          class="md:w-64 bg-white/80 rounded-2xl border border-sky-100 shadow-sm flex-shrink-0
                 flex flex-col overflow-hidden"
        >
          <div class="px-4 py-3 border-b border-sky-50 flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <div class="flex items-center space-x-2">
                <span class="text-sm font-medium text-sky-800">在线用户</span>
                <span class="text-[11px] text-gray-400">共 {{ onlineUsers.length }} 人</span>
              </div>
            </div>
          </div>
          <div class="flex-1 overflow-y-auto custom-scrollbar px-3 py-2 space-y-1">
            <div
              v-for="user in onlineUsers"
              :key="user.id"
              class="flex items-center justify-between px-2.5 py-2 rounded-xl hover:bg-sky-50/80 transition-colors duration-150"
            >
              <div class="flex items-center space-x-2">
                <div
                  class="w-7 h-7 rounded-full bg-gradient-to-br from-sky-200 to-pink-200 flex items-center justify-center text-xs text-sky-900 font-semibold"
                >
                  {{ user.name.charAt(0) }}
                </div>
                <div class="flex flex-col">
                  <span class="text-xs font-medium text-sky-800 truncate max-w-[90px]">
                    {{ user.name }}
                  </span>
                  <span
                    v-if="user.name === currentUserName"
                    class="text-[10px] text-pink-500 mt-0.5"
                  >
                    你自己
                  </span>
                </div>
              </div>
              <span
                class="inline-flex items-center text-[10px] text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full"
              >
                ● 在线
              </span>
            </div>
          </div>
        </aside>

        <!-- 聊天区 -->
        <section
          class="flex-1 bg-sky-50/70 rounded-2xl border border-sky-100 shadow-inner flex flex-col overflow-hidden"
        >
          <!-- 消息列表 -->
          <div
            ref="chatContainerRef"
            class="flex-1 overflow-y-auto custom-scrollbar px-3 sm:px-4 py-3 space-y-2"
          >
            <div
              v-if="messages.length === 0"
              class="h-full flex items-center justify-center text-xs text-gray-400"
            >
              暂无消息，先打个招呼吧～
            </div>

            <div
              v-for="msg in messages"
              :key="msg.id"
              class="flex w-full"
              :class="msg.isSelf ? 'justify-end' : 'justify-start'"
            >
              <div
                class="max-w-[82%] sm:max-w-[75%] flex flex-col space-y-1 fade-in-up"
                :class="msg.isSelf ? 'items-end' : 'items-start'"
              >
                <!-- 头像 + 昵称 + 时间 -->
                <div class="flex items-center space-x-2" :class="msg.isSelf ? 'flex-row-reverse space-x-reverse' : ''">
                  <div
                    class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold
                           bg-gradient-to-br"
                    :class="msg.isSelf
                      ? 'from-sky-300 to-pink-200 text-sky-900'
                      : 'from-sky-200 to-pink-100 text-sky-800'"
                  >
                    {{ msg.senderName.charAt(0) }}
                  </div>
                  <div class="flex items-center space-x-1 text-[11px] text-gray-500">
                    <span class="font-medium" :class="msg.isSelf ? 'text-sky-700' : 'text-pink-700'">
                      {{ msg.senderName }}
                    </span>
                    <span>·</span>
                    <span>{{ msg.time }}</span>
                  </div>
                </div>

                <!-- 消息气泡 + 点赞按钮 -->
                <div class="flex items-end space-x-1" :class="msg.isSelf ? 'flex-row-reverse space-x-reverse' : ''">
                  <div
                    class="px-3 py-2 rounded-2xl text-sm leading-relaxed shadow-sm transition-colors duration-200"
                    :class="msg.isSelf
                      ? 'bg-gradient-to-r from-sky-200 to-pink-100 text-sky-900 rounded-br-sm'
                      : 'bg-white text-gray-800 rounded-bl-sm border border-sky-50'"
                  >
                    <p class="whitespace-pre-wrap break-words">
                      {{ msg.content }}
                    </p>
                  </div>

                  <!-- 只对“他人消息”显示点赞按钮，系统提示不显示 -->
                  <button
                    v-if="!msg.isSelf && msg.senderName !== '系统提示'"
                    @click="toggleLike(msg)"
                    class="ml-0.5 text-base transition-all duration-150"
                    :class="msg.liked
                      ? 'text-pink-500 scale-110'
                      : 'text-gray-300 hover:text-pink-400 hover:scale-110'"
                    title="轻轻点个心动"
                  >
                    {{ msg.liked ? '❤️' : '🤍' }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- 底部输入区 -->
          <div class="border-t border-sky-100 bg-white/90 px-3 sm:px-4 py-2.5 space-y-2">
            <!-- 表情栏 -->
            <div class="flex items-center space-x-2 text-xl">
              <span class="text-[11px] text-gray-400 mr-1">表情</span>
              <button
                v-for="emoji in emojiList"
                :key="emoji"
                @click="handleEmojiClick(emoji)"
                class="w-8 h-8 flex items-center justify-center rounded-full
                       hover:bg-sky-50 active:scale-95 transition-all duration-150"
              >
                {{ emoji }}
              </button>
            </div>

            <!-- 输入 + 发送 -->
            <div class="flex items-center space-x-2">
              <textarea
                v-model="messageInput"
                @keyup.enter.exact.prevent="handleSend"
                rows="1"
                placeholder="按 Enter 发送，和在线的小伙伴说点什么吧～"
                class="flex-1 resize-none rounded-2xl border border-sky-100 bg-sky-50/70 px-3 py-2 text-sm
                       focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300
                       custom-scrollbar
                       transition-all duration-200 shadow-inner"
              ></textarea>
              <button
                @click="handleSend"
                :disabled="!canSend"
                class="flex items-center justify-center px-4 py-2 rounded-2xl text-sm font-medium
                       bg-gradient-to-r from-sky-300 to-pink-300 text-sky-900
                       shadow-md shadow-sky-100
                       disabled:opacity-60 disabled:cursor-not-allowed
                       hover:from-sky-400 hover:to-pink-400
                       active:scale-[0.97]
                       transition-all duration-200"
              >
                发送
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script setup>
/*
  关键逻辑说明：
  - 所有数据（在线用户、消息列表）都在本地内存中模拟，不依赖任何后端接口；
  - 使用 Vue 3 Composition API 管理状态；
  - 消息对象结构：{ id, senderName, isSelf, content, time, liked }；
  - 仅他人消息可以“点赞/心动”，自己消息不可点赞；
  - 使用 ref 记录聊天区域 DOM，并在发送/加入时自动滚动到底部。
*/

import { ref, onMounted, nextTick, computed } from 'vue';

// 用户昵称与进入状态
const nickname = ref('');
const hasEntered = ref(false);
const currentUserName = ref('');

// 模拟在线用户（不包含自己，进入时再加入）
const allMockUsers = [
  { id: 1, name: '小夏' },
  { id: 2, name: '阿青' },
  { id: 3, name: '木木' },
  { id: 4, name: '星河' },
  { id: 5, name: '知晚' }
];

// 实际显示的在线用户列表
const onlineUsers = ref([]);

// 表情列表（点击插入到输入框）
const emojiList = ['😊', '😂', '❤️', '👍'];

// 消息输入框
const messageInput = ref('');

// 消息列表
const messages = ref([]);

// 聊天容器，用于滚动到底部
const chatContainerRef = ref(null);

// 简单的自增消息 ID 计数器
let nextMessageId = 1;

// 格式化时间为 HH:mm
function formatTime(date) {
  var h = date.getHours();
  var m = date.getMinutes();
  var hh = ('0' + h).slice(-2);
  var mm = ('0' + m).slice(-2);
  return hh + ':' + mm;
}

// 创建一条消息对象
function createMessage(senderName, isSelf, content, time) {
  return {
    id: nextMessageId++,
    senderName: senderName,
    isSelf: isSelf,
    content: content,
    time: time || formatTime(new Date()),
    liked: false
  };
}

// 初始化在线用户与几条模拟消息
onMounted(function () {
  // 随机取 3~4 个在线用户
  var count = 3 + Math.floor(Math.random() * 2); // 3 或 4
  onlineUsers.value = allMockUsers.slice(0, count);

  // 初始模拟几条消息（全部来自他人，方便体验点赞功能）
  messages.value = [
    createMessage('小夏', false, '嗨～欢迎来到轻聊空间～', '09:30'),
    createMessage('阿青', false, '这里可以匿名随便聊几句～', '09:31'),
    createMessage('木木', false, '喜欢的话可以点个 ❤️ 哦', '09:32')
  ];
  scrollToBottom();
});

// 进入聊天（设置昵称）
function handleEnterChat() {
  var name = nickname.value ? nickname.value.trim() : '';
  if (!name) {
    return;
  }

  hasEntered.value = true;
  currentUserName.value = name;

  // 如果在线列表中没有当前用户，则加入
  var exists = onlineUsers.value.some(function (user) {
    return user.name === name;
  });
  if (!exists) {
    onlineUsers.value.unshift({
      id: Date.now(),
      name: name
    });
  }

  // 系统提示一条加入消息
  messages.value.push(
    createMessage('系统提示', false, name + ' 加入了聊天')
  );
  scrollToBottom();
}

// 是否可以发送消息（输入非空且已进入）
const canSend = computed(function () {
  var text = messageInput.value ? messageInput.value.trim() : '';
  return hasEntered.value && text.length > 0;
});

// 发送文本消息
function handleSend() {
  if (!canSend.value) {
    return;
  }
  var text = messageInput.value.trim();

  messages.value.push(
    createMessage(currentUserName.value || '我', true, text)
  );

  // 发送后清空输入框
  messageInput.value = '';
  scrollToBottom();
}

// 点击表情，插入输入框光标末尾
function handleEmojiClick(emoji) {
  var current = messageInput.value || '';
  messageInput.value = current + emoji;
}

// 点赞 / 取消点赞（仅针对他人消息）
function toggleLike(message) {
  if (message.isSelf || message.senderName === '系统提示') {
    return;
  }
  message.liked = !message.liked;
}

// 滚动到消息底部
function scrollToBottom() {
  nextTick(function () {
    var el = chatContainerRef.value;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  });
}
</script>
