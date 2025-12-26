const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-chat');
const loading = document.getElementById('loading');
const currentTime = document.getElementById('current-time');

function updateTime(){
  currentTime.textContent = new Date().toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'});
}
updateTime();

function addMessage(text,sender){
  const div=document.createElement('div');
  div.className= sender==='user'?'user-message':'bot-message';
  div.innerHTML=`<div class="avatar"><i class="fas fa-${sender==='user'?'user':'robot'}"></i></div>
  <div class="message-content">
  <div class="sender">${sender==='user'?'أنت':'مساعد Mistral'}</div>
  <div class="text">${text}</div>
  <div class="timestamp">${new Date().toLocaleTimeString('ar-SA')}</div>
  </div>`;
  chatContainer.appendChild(div);
  chatContainer.scrollTop=chatContainer.scrollHeight;
}

async function sendMessage(){
  const text=userInput.value.trim();
  if(!text)return;
  addMessage(text,'user');
  userInput.value='';
  loading.classList.remove('hidden');
  setTimeout(()=>{
    addMessage('هذه نسخة جاهزة للربط مع Backend.','bot');
    loading.classList.add('hidden');
  },1000);
}

sendBtn.onclick=sendMessage;
userInput.onkeydown=e=>{
  if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMessage();}
};

clearBtn.onclick=()=>{chatContainer.innerHTML='';updateTime();};
