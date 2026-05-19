const chat = document.getElementById("chat-box");
const messageInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("btn");
const params = new URLSearchParams(location.search);
const user = params.get("ID");



//채팅창 갱신하기
//진윤호 작성
function fetchMessages(){
    const shouldScroll = chat.scrollTop + chat.clientHeight >= chat.scrollHeight - 5;
    fetch('/messages')
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        chat.innerHTML = ''; //채팅창 비우기


        for (let i = 0; i < data.length; i++) {
          let msg = data[i];

          let wrapper = document.createElement("div");
          wrapper.className = "d-flex flex-column";

          let msgDiv = document.createElement("div");
          msgDiv.className = "message";

          // 여기서 바로 user와 비교
          if (msg.user === user) {
            msgDiv.classList.add("user1");
          } else {
            msgDiv.classList.add("user2");
          }

          msgDiv.innerHTML = '<strong>' + msg.user + '</strong>: <br>' + replaceEmojis(msg.text);


          let timeDiv = document.createElement("div");
          timeDiv.className = "time";
          timeDiv.textContent = `[${msg.time}]`;

          wrapper.appendChild(msgDiv);
          wrapper.appendChild(timeDiv);
          chat.appendChild(wrapper);
          

        }
         if (shouldScroll) {
        chat.scrollTop = chat.scrollHeight;
      }
    });
}

//채팅 보내기
//이후로 김민준 작성
function sendMessage() {
  const text = messageInput.value;
  if (!user || !text) return; //메세지 인풋이 없으면 아무것도 안함

  fetch('/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({user,text})
  }).then(() => {
    messageInput.value = '';
    fetchMessages();
  });
}

  const emojiMap = {
    ":smile:": "😄",
    ":sad:": "😢",
    ":fire:": "🔥",
    ":heart:": "❤️",
    ":poop" :"💩"
    // 필요시 계속 추가
  }

function emojiReplacer(match) {
  return emojiMap[match] || match;
}

function replaceEmojis(text) {
  return text.replace(/:\w+:/g, emojiReplacer);
}


// 전송 버튼 클릭하면 메시지 보내도록 이벤트리스너 설정
sendBtn.addEventListener('click', sendMessage);

// 메시지 입력창에서 엔터키 누르면 메시지 보내도록 이벤트리스너 설정
messageInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') sendMessage();
});




setInterval(fetchMessages, 1000); // 1초에 한번씩 로딩
fetchMessages();