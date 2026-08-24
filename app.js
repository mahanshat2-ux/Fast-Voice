import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";

import {
    getDatabase,
    ref,
    push,
    set,
    update,
    remove,
    onValue,
    onDisconnect
} from
"https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";

forceLongPolling();


const firebaseConfig = {
    apiKey: "AIzaSyB5L8c5GpogxXHPa2jK_RDdjNz23-I31Ow",
    authDomain: "fast-voice.firebaseapp.com",
    databaseURL: "https://fast-voice-default-rtdb.firebaseio.com/",
    projectId: "fast-voice",
    storageBucket: "fast-voice.firebasestorage.app",
    messagingSenderId: "427306623469",
    appId: "1:427306623469:web:26927fa92b9053acd907e4",
    measurementId: "G-2ZLK8JN5TS"
};


const app = initializeApp(firebaseConfig);

const db = getDatabase(app);


// عناصر صفحه

const usernameInput =
    document.getElementById("username");

const roomsDiv =
    document.getElementById("rooms");

const hostBtn =
    document.getElementById("hostBtn");

const joinBtn =
    document.getElementById("joinBtn");

const roomPanel =
    document.getElementById("roomPanel");

const roomTitle =
    document.getElementById("roomTitle");

const roomIdText =
    document.getElementById("roomId");

const usersDiv =
    document.getElementById("users");

const leaveBtn =
    document.getElementById("leaveBtn");


// وضعیت فعلی

let currentRoom = null;
let currentUser = null;


// =====================================================
// ساخت روم
// =====================================================

hostBtn.onclick = async () => {

    const name =
        usernameInput.value.trim();

    if (!name) {

        alert("Enter your name.");

        return;
    }


    const roomRef =
        push(ref(db, "rooms"));

    const roomId =
        roomRef.key;


    await set(roomRef, {

        name: name + "'s Room",

        host: name,

        users: {

            [name]: true

        }

    });


    openRoom(roomId, name);
};


// =====================================================
// نمایش روم‌ها
// =====================================================

const roomsRef =
    ref(db, "rooms");


onValue(roomsRef, snapshot => {

    roomsDiv.innerHTML = "";


    snapshot.forEach(room => {

        const data =
            room.val();


        const div =
            document.createElement("div");


        div.className =
            "room";


        div.innerHTML = `
            <strong>${data.name}</strong>
            <br>
            Host: ${data.host}
            <br>
            <button>JOIN</button>
        `;


        div.querySelector("button").onclick =
            () => joinRoom(room.key);


        roomsDiv.appendChild(div);

    });

});


// =====================================================
// ورود به روم
// =====================================================

async function joinRoom(roomId) {

    const name =
        usernameInput.value.trim();


    if (!name) {

        alert("Enter your name.");

        return;
    }


    const userRef =
        ref(
            db,
            `rooms/${roomId}/users/${name}`
        );


    await set(userRef, true);


    openRoom(roomId, name);
}


// =====================================================
// باز کردن پنل روم
// =====================================================

function openRoom(roomId, name) {

    currentRoom =
        roomId;

    currentUser =
        name;


    roomPanel.classList.remove(
        "hidden"
    );


    roomTitle.textContent =
        "ROOM";


    roomIdText.textContent =
        roomId;


    watchUsers(roomId);
}


// =====================================================
// نمایش کاربران روم
// =====================================================

function watchUsers(roomId) {

    const usersRef =
        ref(
            db,
            `rooms/${roomId}/users`
        );


    onValue(usersRef, snapshot => {

        usersDiv.innerHTML = "";


        snapshot.forEach(user => {

            const div =
                document.createElement("div");

            div.textContent =
                "👤 " + user.key;

            usersDiv.appendChild(div);

        });

    });
}


// =====================================================
// خروج
// =====================================================

leaveBtn.onclick = async () => {

    if (!currentRoom ||
        !currentUser) {

        return;
    }


    const userRef =
        ref(
            db,
            `rooms/${currentRoom}/users/${currentUser}`
        );


    await remove(userRef);


    roomPanel.classList.add(
        "hidden"
    );


    currentRoom =
        null;

    currentUser =
        null;
};

console.log("APP STARTED");

set(ref(db, "test"), {
    message: "hello"
})
.then(() => {
    console.log("FIREBASE WORKS");
})
.catch((error) => {
    console.error("FIREBASE ERROR:", error);
});